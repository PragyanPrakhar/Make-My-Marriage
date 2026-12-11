import { redirect } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { getCurrentIdentity } from "@/modules/auth/session";
import { SignOutButton } from "@/modules/auth/sign-out-button";

export default async function Page() {
  const identity = await getCurrentIdentity();
  if (!identity) redirect("/login");
  if (!identity.currentWedding) redirect("/setup");

  return (
    <PageShell title="Wedding dashboard">
      <p>Your planning workspace will be available here.</p>
      <SignOutButton />
    </PageShell>
  );
}
