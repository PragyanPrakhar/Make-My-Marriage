import { authResponse, mutationOrigin } from "@/modules/auth/auth-http";
import { clearSession } from "@/modules/auth/session";

export async function POST(request: Request) {
  return authResponse(204, async () => {
    await clearSession(mutationOrigin(request));
  });
}
