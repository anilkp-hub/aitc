"use client";

import { useState } from "react";
import { Check, CheckCircle2, Clock, X, XCircle } from "lucide-react";

type MembershipStatus = "pending" | "approved" | "rejected";

interface Applicant {
  id: string;
  name: string;
  email: string;
  role: string;
  institution: string;
  reason: string;
  status: MembershipStatus;
}

const initialApplicants: Applicant[] = [
  {
    id: "app-1",
    name: "Sample Applicant A",
    email: "teacher.a@example.edu",
    role: "School Teacher",
    institution: "Horizon Secondary School",
    reason:
      "Looking to learn practical AI literacy activities for middle school science classes.",
    status: "pending",
  },
  {
    id: "app-2",
    name: "Sample Applicant B",
    email: "lecturer.b@example.edu",
    role: "College Lecturer / Professor",
    institution: "Metro Institute of Technology",
    reason:
      "Interested in collaborating on ethical AI assessment policies for undergraduate courses.",
    status: "pending",
  },
  {
    id: "app-3",
    name: "Sample Member C",
    email: "educator.c@example.edu",
    role: "EdTech Professional",
    institution: "Open Learning Lab",
    reason:
      "Sharing open-access AI curriculum guides with global educators.",
    status: "approved",
  },
];

function StatusBadge({ status }: { status: MembershipStatus }) {
  if (status === "approved") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal">
        <CheckCircle2 size={14} /> Approved
      </span>
    );
  }
  if (status === "rejected") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
        <XCircle size={14} /> Rejected
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
      <Clock size={14} /> Pending
    </span>
  );
}

export function MemberApprovalQueue() {
  const [applicants, setApplicants] = useState<Applicant[]>(initialApplicants);
  const [filter, setFilter] = useState<"all" | MembershipStatus>("all");

  const updateStatus = (id: string, status: MembershipStatus) => {
    setApplicants((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const filteredApplicants =
    filter === "all"
      ? applicants
      : applicants.filter((item) => item.status === filter);

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "approved", "rejected"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize transition sm:text-sm ${
              filter === tab
                ? "bg-navy text-white"
                : "border border-border bg-white text-slate-600 hover:border-blue/40 hover:text-navy"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Applicant Cards */}
      <div className="space-y-4">
        {filteredApplicants.length === 0 ? (
          <div className="card p-8 text-center text-sm text-slate-600">
            No applications match the selected filter.
          </div>
        ) : (
          filteredApplicants.map((applicant) => (
            <div key={applicant.id} className="card p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-lg font-bold text-navy">
                      {applicant.name}
                    </h2>
                    <StatusBadge status={applicant.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    {applicant.email} · {applicant.role} ·{" "}
                    {applicant.institution}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {applicant.reason}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => updateStatus(applicant.id, "approved")}
                    disabled={applicant.status === "approved"}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Check size={15} /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus(applicant.id, "rejected")}
                    disabled={applicant.status === "rejected"}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <X size={15} /> Reject
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}