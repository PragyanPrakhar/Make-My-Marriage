import { AuthHttpError, authResponse } from "@/modules/auth/auth-http";
import { getCurrentIdentity } from "@/modules/auth/session";

export async function GET() {
  return authResponse(200, async () => {
    const identity = await getCurrentIdentity();
    if (!identity) throw new AuthHttpError(401, "SESSION_EXPIRED", "Sign in to continue.");
    return identity;
  });
}
