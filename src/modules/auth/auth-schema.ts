import { z } from "zod";

const email = z.string().trim().max(254).pipe(z.email("Enter a valid email address."));
const password = z.string().min(1, "Enter your password.").max(128, "Use at most 128 characters.");

export const loginSchema = z.strictObject({ email, password });
export const registrationSchema = z.strictObject({
  displayName: z.string().trim().min(1, "Enter your full name.").max(100, "Use at most 100 characters."),
  email,
  password: password.min(15, "Use at least 15 characters."),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegistrationInput = z.infer<typeof registrationSchema>;
