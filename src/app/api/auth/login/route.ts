import { authResponse, mutationOrigin, readAuthBody } from "@/modules/auth/auth-http";
import { loginSchema } from "@/modules/auth/auth-schema";
import { loginAccount } from "@/modules/auth/auth-service";
import { throttleAuth } from "@/modules/auth/auth-throttle";

export async function POST(request: Request) {
  return authResponse(200, async () => {
    const origin = mutationOrigin(request);
    const input = await readAuthBody(request, loginSchema);
    await throttleAuth(request, "login", input.email);
    return loginAccount(input, origin);
  });
}
