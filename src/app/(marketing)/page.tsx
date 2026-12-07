import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";

export default function HomePage() {
  return (
    <PageShell title="Make My Marriage">
      <p>A shared workspace for planning an Indian wedding.</p>
      <nav aria-label="Account" className="flex gap-4">
        <Link className="underline" href="/login">Sign in</Link>
        <Link className="underline" href="/register">Create an account</Link>
      </nav>
    </PageShell>
  );
}
