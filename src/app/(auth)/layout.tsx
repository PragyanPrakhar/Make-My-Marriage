import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import logo from "../../../public/images/home/logo.png";
import { inter, manrope } from "../fonts/typography";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${inter.variable} ${manrope.variable} flex min-h-svh flex-col bg-surface font-body-md text-body-md text-on-surface antialiased`}>
      <header className="mx-auto flex h-16 w-full max-w-7xl shrink-0 items-center px-margin-mobile md:px-margin-tablet lg:px-margin">
        <Link href="/" className="inline-flex items-center gap-space-sm rounded-sm font-label-md text-label-md text-on-surface-variant hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          <span aria-hidden="true">←</span>
          Back to Home
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-margin-mobile py-space-lg sm:py-space-xl">
        <div className="w-full max-w-md rounded-xl bg-surface-container-lowest p-space-lg shadow-xl md:p-space-xl">
          <div className="mb-space-lg flex items-center gap-space-sm">
            <Image src={logo} alt="" width={36} height={36} className="size-9 rounded-lg" />
            <span className="font-headline-sm text-headline-sm font-semibold">Make My Marriage</span>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
