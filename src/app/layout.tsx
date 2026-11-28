import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://aitc.example.com"),

  title: {
    default: "AI Teachers Community | AITC",
    template: "%s | AI Teachers Community",
  },

  description:
    "Join the AI Teachers Community (AITC), a global network empowering educators to understand, adopt and responsibly use artificial intelligence in education.",

  applicationName: "AI Teachers Community",

  keywords: [
    "AI Teachers Community",
    "AITC",
    "Artificial Intelligence in Education",
    "AI for Teachers",
    "Educational Technology",
    "AI Learning Resources",
    "Teacher Collaboration",
  ],

  openGraph: {
    title: "AI Teachers Community | Empowering Educators",
    description:
      "Empowering educators worldwide through AI knowledge, collaboration and practical learning resources.",
    siteName: "AI Teachers Community",
    type: "website",
    locale: "en_US",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}