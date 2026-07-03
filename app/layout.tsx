import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Devfolio — Build your developer portfolio",
    template: "%s | Devfolio",
  },
  description:
    "Devfolio is a personal developer portfolio builder. Pick a template, add your projects, skills and experience, and publish a beautiful portfolio in minutes.",
  keywords: [
    "developer portfolio",
    "portfolio builder",
    "resume",
    "projects",
    "Next.js",
  ],
  openGraph: {
    title: "Devfolio — Build your developer portfolio",
    description:
      "Create and publish a beautiful developer portfolio in minutes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
