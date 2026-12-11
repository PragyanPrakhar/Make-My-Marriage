import "server-only";
import { connectDatabase } from "@/lib/db/mongoose";

let readiness: Promise<void> | undefined;

async function verifyAuthIndexes() {
  const mongoose = await connectDatabase();
  const [userIndexes, attemptIndexes] = await Promise.all([
    mongoose.connection.collection("users").listIndexes().toArray(),
    mongoose.connection.collection("authAttemptCounts").listIndexes().toArray(),
  ]);

  const uniqueEmail = userIndexes.some((index) =>
    index.key.emailNormalized === 1 && Object.keys(index.key).length === 1 &&
    index.unique === true && !index.partialFilterExpression && !index.sparse);
  const attemptExpiry = attemptIndexes.some((index) =>
    index.key.expiresAt === 1 && Object.keys(index.key).length === 1 &&
    index.expireAfterSeconds === 0 && !index.partialFilterExpression);

  if (!uniqueEmail || !attemptExpiry) {
    throw new Error("Provision the required auth indexes before accepting authentication requests.");
  }
}

export function ensureAuthIndexes() {
  readiness ??= verifyAuthIndexes().catch((error: unknown) => {
    readiness = undefined;
    throw error;
  });
  return readiness;
}
