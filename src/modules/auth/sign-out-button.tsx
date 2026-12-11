"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  async function signOut() {
    setPending(true);
    setError(false);
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (response.status === 204) {
        router.replace("/login");
        router.refresh();
        return;
      }
    } catch {
      // Give the same retry action for network and server failures.
    }
    setError(true);
    setPending(false);
  }

  return (
    <div>
      <button type="button" disabled={pending} onClick={signOut}
        className="rounded-lg border border-outline-variant px-4 py-2 text-primary hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-70">
        {pending ? "Signing out…" : "Sign out"}
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-on-error-container">Couldn’t sign out. Please try again.</p>}
    </div>
  );
}
