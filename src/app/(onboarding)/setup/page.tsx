import { redirect } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { getCurrentIdentity } from "@/modules/auth/session";
import { SignOutButton } from "@/modules/auth/sign-out-button";

export default async function Page() {
  const identity = await getCurrentIdentity();
  if (!identity) redirect("/login");
  if (identity.currentWedding) redirect("/app");

  return (
    <PageShell title="Set up your wedding">
      <p>Signed in as {identity.user.displayName}.</p>
      <p>Wedding creation will be available here.</p>
      <SignOutButton />
    </PageShell>
  );
}
