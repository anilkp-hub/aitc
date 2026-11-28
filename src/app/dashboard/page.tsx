import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
  User,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";

export const metadata: Metadata = {
  title: "Member Dashboard",
  description:
    "View your AI Teachers Community (AITC) membership status, submitted posts, and profile.",
};

export default function MemberDashboardPage() {
  return (
    <DashboardShell
      area="member"
      title="Member Dashboard"
      subtitle="Manage your AITC profile, track submitted posts, and participate in community discussions."
    >
      {/* Membership Status Card */}
      <div className="card mb-6 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-lg font-bold text-navy">Membership Status</h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal">
                <CheckCircle2 size={14} /> Approved Member
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-600">
              Your account is active. All new posts you submit enter the
              moderator review queue before appearing publicly.
            </p>
          </div>
        </div>

        <Link href="/dashboard/my-posts" className="btn-primary shrink-0">
          Submit a Post <ArrowRight size={16} />
        </Link>
      </div>

      {/* Summary Stats */}
      <div className="mb-8 grid gap-5 sm:grid-cols-3">
        <div className="card p-6">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-sm font-medium">Total Posts</span>
            <FileText size={18} className="text-blue" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">3</p>
          <p className="mt-1 text-xs text-slate-500">Sample showcase count</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-sm font-medium">Pending Review</span>
            <Clock size={18} className="text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">1</p>
          <p className="mt-1 text-xs text-slate-500">Awaiting moderator approval</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-sm font-medium">Published</span>
            <CheckCircle2 size={18} className="text-teal" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">2</p>
          <p className="mt-1 text-xs text-slate-500">Visible to the community</p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid gap-6 sm:grid-cols-2">
        <Link href="/dashboard/profile" className="card group p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue">
            <User size={22} />
          </div>
          <h3 className="mt-4 text-lg font-bold text-navy">
            Update Your Educator Profile
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Review your role, school or institution, and teaching interests.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue">
            Go to Profile{" "}
            <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link href="/dashboard/my-posts" className="card group p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue">
            <FileText size={22} />
          </div>
          <h3 className="mt-4 text-lg font-bold text-navy">
            Manage &amp; Submit Posts
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Draft a new community post and track its moderation status.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue">
            View My Posts{" "}
            <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </DashboardShell>
  );
}