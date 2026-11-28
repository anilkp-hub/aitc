"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Info, Lock, Mail } from "lucide-react";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [noticeVisible, setNoticeVisible] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNoticeVisible(true);
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-7 sm:p-9">
      <div>
        <label
          htmlFor="login-email"
          className="mb-2 block text-sm font-semibold text-navy"
        >
          Email Address
        </label>
        <div className="relative">
          <Mail
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@school.edu"
            className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="login-password"
          className="mb-2 block text-sm font-semibold text-navy"
        >
          Password
        </label>
        <div className="relative">
          <Lock
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-11 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition hover:text-navy focus-visible:outline-2 focus-visible:outline-blue"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {noticeVisible && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-navy"
        >
          <Info size={18} className="mt-0.5 shrink-0 text-blue" />
          <p>
            Sign-in UI is ready. Live authentication and member-status checks
            will be connected when Supabase Auth is configured in the next
            phase.
          </p>
        </div>
      )}

      <button type="submit" className="btn-primary w-full">
        Sign In <ArrowRight size={16} />
      </button>

      <p className="text-center text-sm text-slate-600">
        New to AITC?{" "}
        <Link
          href="/register"
          className="font-semibold text-blue hover:underline"
        >
          Apply for membership
        </Link>
      </p>
    </form>
  );
}