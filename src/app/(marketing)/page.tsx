import localFont from "next/font/local";
import { HomePage } from "@/modules/marketing/home-page";
import { inter, manrope } from "../fonts/typography";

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
