import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { RegisterForm } from "@/components/sections/RegisterForm";

export const metadata: Metadata = {
  title: "Join Community",
  description:
    "Apply for membership in the AI Teachers Community (AITC). All registrations are reviewed by an administrator before approval.",
};

export default function RegisterPage() {
  return (
    <main className="bg-background py-16 text-foreground sm:py-24">
      <div className="container max-w-2xl">
        <div className="mb-8 text-center">
          <span className="section-label">Membership Application</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Join AI Teachers Community
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Create your account to apply for membership. An administrator will
            review your registration before member-only community features are
            unlocked.
          </p>
        </div>

        <RegisterForm />

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={15} className="text-teal" />
          <span>
            New accounts start in Pending status until reviewed by an
            administrator
          </span>
        </div>
      </div>
    </main>
  );
}