import localFont from "next/font/local";
import { HomePage } from "@/modules/marketing/home-page";

const inter = localFont({
  src: "../fonts/inter.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
});

const manrope = localFont({
  src: "../fonts/manrope.woff2",
  variable: "--font-manrope",
  weight: "400 700",
  display: "swap",
});

const materialSymbols = localFont({
  src: "../fonts/material-symbols-outlined.woff2",
  variable: "--font-material-symbols",
  display: "block",
  preload: false,
});

export default function Page() {
  return (
    <div className={`${inter.variable} ${manrope.variable} ${materialSymbols.variable}`}>
      <HomePage />
    </div>
  );
}
