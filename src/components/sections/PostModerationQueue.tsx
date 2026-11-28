"use client";

import { useState } from "react";
import { Check, CheckCircle2, Clock, X, XCircle } from "lucide-react";

type ModerationStatus = "pending" | "approved" | "rejected";

interface ModerationPost {
  id: string;
  title: string;
  category: string;
  author: string;
  content: string;
  status: ModerationStatus;
}

const initialQueue: ModerationPost[] = [
  {
    id: "mod-1",
    title: "Drafting Clear Student AI Disclosure Guidelines",
    category: "Ethics & Academic Integrity",
    author: "Sample Educator A",
    content:
      "Comparing three concise syllabus statements for high school and undergraduate courses to help students understand when AI assistance is permitted.",
    status: "pending",
  },
  {
    id: "mod-2",
    title: "Using AI Flashcard Prompts for Vocabulary Review",
    category: "Classroom AI Strategies",
    author: "Sample Educator B",
    content:
      "A quick workflow for generating differentiated vocabulary practice sets while keeping teacher oversight on accuracy.",
    status: "pending",
  },
  {
    id: "mod-3",
    title: "Using AI Role-Play Scenarios for History Discussions",
    category: "Classroom AI Strategies",
    author: "Sample Educator C",
    content:
      "A structured classroom activity where students critique historical perspective prompts and verify primary sources.",
    status: "approved",
  },
];

function StatusBadge({ status }: { status: ModerationStatus }) {
  if (status === "approved") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal">
        <CheckCircle2 size={14} /> Approved &amp; Public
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
      <Clock size={14} /> Pending Review
    </span>
  );
}

export function PostModerationQueue() {
  const [posts, setPosts] = useState<ModerationPost[]>(initialQueue);
  const [filter, setFilter] = useState<"all" | ModerationStatus>("all");

  const updateStatus = (id: string, status: ModerationStatus) => {
    setPosts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const filteredPosts =
    filter === "all" ? posts : posts.filter((item) => item.status === filter);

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

      {/* Post Cards */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="card p-8 text-center text-sm text-slate-600">
            No posts match the selected filter.
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article key={post.id} className="card p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue">
                      {post.category}
                    </span>
                    <StatusBadge status={post.status} />
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-navy">
                    {post.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Submitted by {post.author}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {post.content}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => updateStatus(post.id, "approved")}
                    disabled={post.status === "approved"}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Check size={15} /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus(post.id, "rejected")}
                    disabled={post.status === "rejected"}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <X size={15} /> Reject
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}