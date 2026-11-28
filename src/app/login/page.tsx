import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/sections/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your AI Teachers Community (AITC) member account.",
};

export default function LoginPage() {
  return (
    <main className="bg-background py-16 text-foreground sm:py-24">
      <div className="container max-w-md">
        <div className="mb-8 text-center">
          <span className="section-label">Member Access</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Sign In to AITC
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Access member discussions, shared teaching resources, and community
            events once your membership is approved.
          </p>
        </div>

        <LoginForm />

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={15} className="text-teal" />
          <span>Approved members only · Protected by role-based access</span>
        </div>
      </div>
    </main>
  );
}