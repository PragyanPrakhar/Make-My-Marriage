import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { authPageHref, joinReturnPath } from "@/modules/auth/return-path";
import { getCurrentIdentity } from "@/modules/auth/session";

export default async function Page({ params }: PageProps<"/join/[token]">) {
  const { token } = await params;
  const returnTo = joinReturnPath(`/join/${token}`);
  if (!returnTo) notFound();

  const identity = await getCurrentIdentity();

  return (
    <PageShell title="Join a wedding">
      <p>Accepting organizer invitations will be available here.</p>
      {!identity && (
        <div className="flex flex-wrap gap-4">
          <Link className="underline" href={authPageHref("/login", returnTo)}>Sign in</Link>
          <Link className="underline" href={authPageHref("/register", returnTo)}>Create an account</Link>
        </div>
      )}
    </PageShell>
  );
}
