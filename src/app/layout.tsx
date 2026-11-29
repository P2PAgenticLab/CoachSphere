import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { PwaRegister } from "@/components/pwa-register";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: {
    default: "CoachSphere",
    template: "%s · CoachSphere",
  },
  description:
    "Agentic training for P2P Softtek LLC. Phase 1 teaches data engineering with dbt and Snowflake.",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full">
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
