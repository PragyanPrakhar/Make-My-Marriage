import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccountForm } from "@/modules/auth/account-form";
import { joinReturnPath } from "@/modules/auth/return-path";
import { getCurrentIdentity } from "@/modules/auth/session";

export const metadata: Metadata = { title: "Create an account" };

export default async function Page({ searchParams }: PageProps<"/register">) {
  const returnTo = joinReturnPath((await searchParams).returnTo);
  const identity = await getCurrentIdentity();
  if (identity) redirect(returnTo ?? (identity.currentWedding ? "/app" : "/setup"));
  return <AccountForm mode="register" returnTo={returnTo} />;
}
