import "server-only";
import { findAccountForLogin, insertAccount } from "./account-repository";
import { AuthHttpError } from "./auth-http";
import type { LoginInput, RegistrationInput } from "./auth-schema";
import { recordFailedLogin } from "./auth-throttle";
import { hashPassword, verifyPassword } from "./password";
import { sessionSecret, startSession } from "./session";
import { getCurrentWedding } from "@/modules/weddings/current-membership";

export async function registerAccount({ displayName, email, password }: RegistrationInput, origin: URL) {
  sessionSecret();
  const passwordHash = await hashPassword(password);
  try {
    const account = await insertAccount({ displayName, email }, passwordHash);
    const id = account._id.toHexString();
    await startSession(id, account.tokenVersion, origin);
    return {
      user: { id, displayName: account.displayName, email: account.email },
      currentWedding: null,
      nextStep: "CREATE_OR_JOIN_WEDDING",
    };
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      throw new AuthHttpError(409, "EMAIL_ALREADY_REGISTERED", "An account already exists with this email.");
    }
    throw error;
  }
}

export async function loginAccount({ email, password }: LoginInput, origin: URL) {
  const account = await findAccountForLogin(email);
  const verified = await verifyPassword(password, account?.passwordHash);
  if (!account || account.status !== "ACTIVE" || !verified) {
    await recordFailedLogin(email);
    throw new AuthHttpError(401, "INVALID_CREDENTIALS", "Email or password is incorrect.");
  }

  const id = account._id.toHexString();
  const currentWedding = await getCurrentWedding(account._id);
  await startSession(id, account.tokenVersion, origin);
  return { user: { id, displayName: account.displayName, email: account.email }, currentWedding };
}
