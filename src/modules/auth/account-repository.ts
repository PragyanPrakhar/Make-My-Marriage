import "server-only";
import { Schema, model, models, type Model } from "mongoose";
import { connectDatabase } from "@/lib/db/mongoose";
import { ensureAuthIndexes } from "./auth-indexes";
import type { RegistrationInput } from "./auth-schema";

type Account = Omit<RegistrationInput, "password"> & {
  emailNormalized: string;
  passwordHash: string;
  status: "ACTIVE" | "DISABLED";
  tokenVersion: number;
};

const accountSchema = new Schema<Account>({
  displayName: { type: String, required: true },
  email: { type: String, required: true },
  emailNormalized: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  status: { type: String, enum: ["ACTIVE", "DISABLED"], required: true, default: "ACTIVE" },
  tokenVersion: { type: Number, required: true, default: 0 },
}, { collection: "users", timestamps: true });

const Users = (models.MmmAccount as Model<Account> | undefined) ??
  model<Account>("MmmAccount", accountSchema);

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function insertAccount(input: Omit<RegistrationInput, "password">, passwordHash: string) {
  await ensureAuthIndexes();
  return Users.create({ ...input, emailNormalized: normalizeEmail(input.email), passwordHash });
}

export async function findAccountForLogin(email: string) {
  await connectDatabase();
  return Users.findOne({ emailNormalized: normalizeEmail(email) }).lean();
}

export async function findActiveAccount(id: string, tokenVersion: number) {
  await connectDatabase();
  return Users.findOne({ _id: id, status: "ACTIVE", tokenVersion })
    .select("displayName email")
    .lean();
}
