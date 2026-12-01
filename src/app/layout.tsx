import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import HackathonTracker from "./hackathon-tracker";

export const metadata: Metadata = {
  title: "ThinkBlox Code Auditor — Development",
  description: "Private development foundation; not a functioning audit service.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}<HackathonTracker /></body></html>;
}
