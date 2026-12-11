import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify, errors } from "jose";
import { findActiveAccount } from "./account-repository";
import { getCurrentWedding } from "@/modules/weddings/current-membership";

const cookieName = "mmm_session";
const maxAge = 60 * 60 * 24 * 7;
const issuer = "make-my-marriage";
const audience = "mmm-organizers";

export function sessionSecret() {
  const secret = process.env.JWT_SECRET_OR_PRIVATE_KEY;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error("JWT_SECRET_OR_PRIVATE_KEY must contain at least 32 bytes.");
  }
  return new TextEncoder().encode(secret);
}

function cookieOptions(origin: URL) {
  return { httpOnly: true, secure: origin.protocol === "https:", sameSite: "lax" as const, path: "/" };
}

export async function startSession(id: string, tokenVersion: number, origin: URL) {
  const token = await new SignJWT({ tokenVersion })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(id)
    .setIssuer(issuer)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + maxAge)
    .sign(sessionSecret());
  (await cookies()).set(cookieName, token, { ...cookieOptions(origin), maxAge });
}

export async function clearSession(origin: URL) {
  (await cookies()).set(cookieName, "", { ...cookieOptions(origin), maxAge: 0 });
}

export async function getCurrentIdentity() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;

  let subject: string | undefined;
  let tokenVersion: unknown;
  try {
    const { payload } = await jwtVerify(token, sessionSecret(), {
      algorithms: ["HS256"], issuer, audience, requiredClaims: ["sub", "exp", "iat"],
    });
    subject = payload.sub;
    tokenVersion = payload.tokenVersion;
  } catch (error) {
    if (error instanceof errors.JOSEError) return null;
    throw error;
  }

  if (!subject || !/^[0-9a-f]{24}$/.test(subject) || typeof tokenVersion !== "number" ||
      !Number.isSafeInteger(tokenVersion) || tokenVersion < 0) return null;

  const account = await findActiveAccount(subject, tokenVersion);
  if (!account) return null;
  return {
    user: { id: subject, displayName: account.displayName, email: account.email },
    currentWedding: await getCurrentWedding(account._id),
  };
}
