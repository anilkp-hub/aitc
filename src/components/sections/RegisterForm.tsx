"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";

const roles = [
  "School Teacher",
  "College Lecturer / Professor",
  "Educational Institution Representative",
  "EdTech Professional",
  "Researcher / Student",
  "AI Enthusiast",
];

export function RegisterForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(roles[0]);
  const [institution, setInstitution] = useState("");
  const [reason, setReason] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please check and try again.");
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="card p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal">
          <CheckCircle2 size={30} />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-navy">
          Application Preview Validated
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
          Thank you, <span className="font-semibold text-navy">{fullName}</span>.
          Once Supabase is connected in the next phase, submitting this form
          will create your account with a{" "}
          <span className="font-semibold text-navy">Pending</span> status for
          administrator review before member access is unlocked.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setPassword("");
              setConfirmPassword("");
            }}
            className="btn-secondary"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-7 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="register-name"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Full Name
          </label>
          <input
            id="register-name"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Email Address
          </label>
          <input
            id="register-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@school.edu"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="register-role"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Educator / Background Role
          </label>
          <select
            id="register-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          >
            {roles.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="register-institution"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            School / Organization{" "}
            <span className="font-normal text-slate-400">(Optional)</span>
          </label>
          <input
            id="register-institution"
            type="text"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            placeholder="School, college, or organization"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="register-reason"
          className="mb-2 block text-sm font-semibold text-navy"
        >
          Why would you like to join AITC?
        </label>
        <textarea
          id="register-reason"
          required
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Briefly share your teaching background or interest in AI in education..."
          className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="register-password"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full rounded-xl border border-border bg-background py-3 pl-4 pr-11 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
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

        <div>
          <label
            htmlFor="register-confirm-password"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Confirm Password
          </label>
          <input
            id="register-confirm-password"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary w-full">
        Submit Membership Application <ArrowRight size={16} />
      </button>

      <p className="text-center text-sm text-slate-600">
        Already an approved member?{" "}
        <Link href="/login" className="font-semibold text-blue hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}