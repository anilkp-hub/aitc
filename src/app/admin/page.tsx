import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Review pending membership applications and moderate community posts on AI Teachers Community (AITC).",
};

export default function AdminOverviewPage() {
  return (
    <DashboardShell
      area="admin"
      title="Administrator Dashboard"
      subtitle="Review membership applications, moderate submitted posts, and oversee community quality."
    >
      {/* Summary Stats */}
      <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card p-6">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-sm font-medium">Pending Members</span>
            <Clock size={18} className="text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">2</p>
          <p className="mt-1 text-xs text-slate-500">Awaiting admin review</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-sm font-medium">Pending Posts</span>
            <ClipboardCheck size={18} className="text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">2</p>
          <p className="mt-1 text-xs text-slate-500">In moderation queue</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-sm font-medium">Approved Members</span>
            <Users size={18} className="text-teal" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">18</p>
          <p className="mt-1 text-xs text-slate-500">Sample showcase count</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-sm font-medium">Published Posts</span>
            <CheckCircle2 size={18} className="text-blue" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-navy">24</p>
          <p className="mt-1 text-xs text-slate-500">Sample showcase count</p>
        </div>
      </div>

      {/* Action Queues */}
      <div className="grid gap-6 sm:grid-cols-2">
        <Link href="/admin/users" className="card group p-7">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue">
            <Users size={24} />
          </div>
          <h2 className="mt-5 text-xl font-bold text-navy">
            Membership Approval Queue
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Review new educator registrations and approve or reject membership
            requests.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue">
            Review Applications{" "}
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link href="/admin/moderation" className="card group p-7">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal">
            <ClipboardCheck size={24} />
          </div>
          <h2 className="mt-5 text-xl font-bold text-navy">
            Post Moderation Queue
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Inspect member-submitted posts before they become publicly visible
            in the community.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue">
            Moderate Posts{" "}
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>

      {/* Backend Security Note */}
      <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-white p-6 text-sm text-slate-600">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-teal" />
        <p className="leading-7">
          <span className="font-semibold text-navy">Security Reminder:</span>{" "}
          When Supabase is connected later, administrator-only access, member
          approval rules, and post moderation visibility will be enforced
          directly in PostgreSQL Row Level Security (RLS) policies—not just in
          the UI.
        </p>
      </div>
    </DashboardShell>
  );
}