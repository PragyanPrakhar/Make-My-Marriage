import { authResponse, mutationOrigin, readAuthBody } from "@/modules/auth/auth-http";
import { registrationSchema } from "@/modules/auth/auth-schema";
import { registerAccount } from "@/modules/auth/auth-service";
import { throttleAuth } from "@/modules/auth/auth-throttle";

export async function POST(request: Request) {
  return authResponse(201, async () => {
    const origin = mutationOrigin(request);
    const input = await readAuthBody(request, registrationSchema);
    await throttleAuth(request, "register", input.email);
    return registerAccount(input, origin);
  });
}
