"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { loginSchema, registrationSchema } from "./auth-schema";
import { authPageHref } from "./return-path";

type Props = { mode: "login" | "register"; returnTo?: string };

type ApiResponse = {
  data?: { currentWedding: { id: string } | null };
  error?: { code: string; message: string; details?: { path: string; issue: string }[] };
};

const inputStyle = "min-h-12 w-full rounded-lg border bg-surface px-3 py-2 text-on-surface outline-none focus-visible:ring-2 focus-visible:ring-primary aria-invalid:border-on-error-container";
const fields = {
  displayName: { label: "Full name", type: "text", autoComplete: "name", maxLength: 100 },
  email: { label: "Email address", type: "email", autoComplete: "email", maxLength: 254 },
} as const;

export function AccountForm({ mode, returnTo }: Props) {
  const router = useRouter();
  const registering = mode === "register";
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setFieldErrors({});
    setFormError("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const validation = (registering ? registrationSchema : loginSchema).safeParse(values);
    if (!validation.success) {
      setFieldErrors(Object.fromEntries(validation.error.issues.map(({ path, message }) => [path.join("."), message])));
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const result: ApiResponse = await response.json();

      if (!response.ok || !result.data) {
        const error = result.error;
        if (error?.details?.length) {
          setFieldErrors(Object.fromEntries(error.details.map(({ path, issue }) => [path, issue])));
        } else if (error?.code === "EMAIL_ALREADY_REGISTERED") {
          setFieldErrors({ email: "An account already exists with this email. Sign in instead." });
        } else {
          setFormError(error?.message ?? "We couldn’t complete your request. Please try again.");
        }
        setIsSubmitting(false);
        return;
      }

      router.replace(returnTo ?? (result.data.currentWedding ? "/app" : "/setup"));
      router.refresh();
    } catch {
      setFormError("We couldn’t reach Make My Marriage. Check your connection and try again.");
      setIsSubmitting(false);
    }
  }

  const inputNames = registering ? (["displayName", "email"] as const) : (["email"] as const);
  const alternateHref = authPageHref(registering ? "/login" : "/register", returnTo);

  return (
    <>
      <h1 className="mb-space-xs font-headline-lg text-headline-lg font-bold">
        {registering ? "Create your account" : "Welcome back."}
      </h1>
      <p className="mb-space-lg text-on-surface-variant">
        {registering
          ? "Create an account to set up a wedding or join one you’ve been invited to organize."
          : "Sign in to continue planning your celebration."}
      </p>

      <form method="post" noValidate aria-busy={isSubmitting} onSubmit={submit} className="space-y-space-md">
        {inputNames.map((name) => {
          const { label, ...attributes } = fields[name];
          return (
            <div key={name}>
              <label htmlFor={name} className="mb-1.5 block font-label-md text-label-md">{label}</label>
              <input {...attributes} id={name} name={name} required disabled={isSubmitting}
                className={`${inputStyle} border-outline-variant`}
                aria-invalid={Boolean(fieldErrors[name])}
                aria-describedby={fieldErrors[name] ? `${name}-error` : undefined} />
              {fieldErrors[name] && <p id={`${name}-error`} role="alert" className="mt-1 text-body-sm text-on-error-container">{fieldErrors[name]}</p>}
            </div>
          );
        })}

        <div>
          <label htmlFor="password" className="mb-1.5 block font-label-md text-label-md">Password</label>
          <div className="relative">
            <input id="password" name="password" required disabled={isSubmitting}
              type={showPassword ? "text" : "password"}
              autoComplete={registering ? "new-password" : "current-password"}
              maxLength={128}
              className={`${inputStyle} border-outline-variant pr-16`}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={fieldErrors.password ? "password-error" : registering ? "password-hint" : undefined} />
            <button type="button" aria-controls="password"
              className="absolute inset-y-1 right-1 rounded-md px-2 text-label-sm text-primary focus-visible:outline-2 focus-visible:outline-primary"
              onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}<span className="sr-only"> password</span>
            </button>
          </div>
          {fieldErrors.password ? (
            <p id="password-error" role="alert" className="mt-1 text-body-sm text-on-error-container">{fieldErrors.password}</p>
          ) : registering ? (
            <p id="password-hint" className="mt-1 text-body-sm text-secondary">Use at least 15 characters.</p>
          ) : null}
        </div>

        {formError && <p role="alert" className="rounded-lg bg-error-container px-3 py-2 text-body-sm text-on-error-container">{formError}</p>}

        <button type="submit" disabled={isSubmitting}
          className="min-h-12 w-full rounded-lg bg-primary px-4 py-3 font-label-md text-label-md text-on-primary hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-70">
          {registering
            ? isSubmitting ? "Creating account…" : "Create account"
            : isSubmitting ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="mt-space-lg text-center text-body-sm text-on-surface-variant">
        {registering ? "Already have an account?" : "New to Make My Marriage?"}{" "}
        <Link href={alternateHref} className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          {registering ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </>
  );
}
