import "server-only";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import type { z } from "zod";

export class AuthHttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details?: { path: string; issue: string }[],
    public readonly retryAfter?: number,
  ) {
    super(message);
  }
}

export function mutationOrigin(request: Request) {
  const origin = new URL(process.env.APP_ORIGIN ??
    (process.env.NODE_ENV === "production" ? "" : "http://localhost:3000"));
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname);
  if (origin.protocol !== "https:" && !(local && origin.protocol === "http:")) {
    throw new Error("APP_ORIGIN must use HTTPS outside localhost.");
  }
  if (request.headers.get("origin") !== origin.origin) {
    throw new AuthHttpError(403, "INVALID_ORIGIN", "Reload the page and try again.");
  }
  return origin;
}

export async function readAuthBody<T>(request: Request, schema: z.ZodType<T>) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    throw new AuthHttpError(415, "UNSUPPORTED_MEDIA_TYPE", "Send a JSON request.");
  }

  if (!request.body) throw new AuthHttpError(400, "VALIDATION_ERROR", "Enter your account details.");
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let body = "";
  let bytes = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 8192) {
        await reader.cancel();
        throw new AuthHttpError(413, "PAYLOAD_TOO_LARGE", "The request is too large.");
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } finally {
    reader.releaseLock();
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    throw new AuthHttpError(400, "VALIDATION_ERROR", "Enter valid account details.");
  }

  const result = schema.safeParse(parsed);
  if (!result.success) {
    throw new AuthHttpError(400, "VALIDATION_ERROR", "Please correct the highlighted fields.",
      result.error.issues.map(({ path, message }) => ({ path: path.join("."), issue: message })));
  }
  return result.data;
}

export async function authResponse<T>(status: number, action: () => Promise<T>) {
  const requestId = randomUUID();
  const headers = { "X-Request-Id": requestId, "Cache-Control": "no-store" };

  try {
    const data = await action();
    if (status === 204) return new NextResponse(null, { status, headers });
    return NextResponse.json({ data, meta: { requestId } }, { status, headers });
  } catch (error) {
    if (error instanceof AuthHttpError) {
      return NextResponse.json({
        error: { code: error.code, message: error.message, details: error.details },
        meta: { requestId },
      }, {
        status: error.status,
        headers: error.retryAfter ? { ...headers, "Retry-After": String(error.retryAfter) } : headers,
      });
    }
    console.error("Auth request failed", { requestId, errorType: error instanceof Error ? error.name : "Unknown" });
    return NextResponse.json({
      error: { code: "SERVICE_UNAVAILABLE", message: "Account services are unavailable. Please try again shortly." },
      meta: { requestId },
    }, { status: 503, headers });
  }
}
