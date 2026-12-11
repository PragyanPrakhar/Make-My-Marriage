import "server-only";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { setTimeout } from "node:timers/promises";
import { Schema, model, models, type Model } from "mongoose";
import { normalizeEmail } from "./account-repository";
import { AuthHttpError } from "./auth-http";
import { ensureAuthIndexes } from "./auth-indexes";
import { sessionSecret } from "./session";

type AttemptCount = { _id: string; count: number; expiresAt: Date };

const attemptSchema = new Schema<AttemptCount>({
  _id: { type: String, required: true },
  count: { type: Number, required: true },
  expiresAt: { type: Date, required: true, expires: 0 },
}, { collection: "authAttemptCounts", versionKey: false });

const Attempts = (models.MmmAuthAttempt as Model<AttemptCount> | undefined) ??
  model<AttemptCount>("MmmAuthAttempt", attemptSchema);

const windowMs = 10 * 60 * 1000;

function windowExpiry(now: number) {
  return new Date((Math.floor(now / windowMs) + 1) * windowMs);
}

function bucketId(key: string) {
  return createHmac("sha256", sessionSecret()).update(key).digest("hex");
}

function failureBucket(email: string, expiresAt: Date) {
  return `login-failures:${expiresAt.getTime()}:${normalizeEmail(email)}`;
}

function isDuplicateKey(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === 11000;
}

async function countAttempt(key: string, expiresAt: Date) {
  const filter = { _id: bucketId(key) };
  const update = { $inc: { count: 1 }, $setOnInsert: { expiresAt } };
  try {
    return (await Attempts.findOneAndUpdate(filter, update, { upsert: true, new: true })).count;
  } catch (error) {
    if (!isDuplicateKey(error)) throw error;
    const bucket = await Attempts.findOneAndUpdate(filter, update, { new: true });
    if (!bucket) throw error;
    return bucket.count;
  }
}

export async function throttleAuth(request: Request, action: "register" | "login", email: string) {
  await ensureAuthIndexes();

  const now = Date.now();
  const expiresAt = windowExpiry(now);
  const prefix = `${action}:${expiresAt.getTime()}`;
  // Trust the hosting platform's IP header only on Vercel. Other hosts share a fallback bucket.
  const forwardedIp = process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for") : null;
  const ip = forwardedIp && isIP(forwardedIp) ? forwardedIp : null;

  function reject() {
    throw new AuthHttpError(429, "RATE_LIMITED", "Too many attempts. Please try again later.",
      undefined, Math.ceil((expiresAt.getTime() - now) / 1000));
  }

  if (await countAttempt(`${prefix}:ip:${ip ?? "shared"}`, expiresAt) > (ip ? 40 : 200)) reject();
  if (action === "register") {
    if (await countAttempt(`${prefix}:account:${normalizeEmail(email)}`, expiresAt) > 10) reject();
    return;
  }

  const bucket = await Attempts.findById(bucketId(failureBucket(email, expiresAt))).select("count").lean();
  if (bucket && bucket.count >= 3) {
    const delayMs = Math.min(1000, 250 * (bucket.count - 2));
    await setTimeout(delayMs);
  }
}

export async function recordFailedLogin(email: string) {
  const expiresAt = windowExpiry(Date.now());
  await countAttempt(failureBucket(email, expiresAt), expiresAt);
}
