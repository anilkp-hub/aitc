"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Plus, Trash2, XCircle } from "lucide-react";

type PostStatus = "approved" | "pending" | "rejected";

interface MemberPost {
  id: string;
  title: string;
  category: string;
  content: string;
  status: PostStatus;
  createdAt: string;
}

const initialPosts: MemberPost[] = [
  {
    id: "post-1",
    title: "Using AI Role-Play Scenarios for History Discussions",
    category: "Classroom AI Strategies",
    content:
      "A structured classroom activity where students critique historical perspective prompts and verify primary sources.",
    status: "approved",
    createdAt: "Sample Post · Published",
  },
  {
    id: "post-2",
    title: "Drafting Clear Student AI Disclosure Guidelines",
    category: "Ethics & Academic Integrity",
    content:
      "Comparing three concise syllabus statements for high school and undergraduate courses.",
    status: "pending",
    createdAt: "Sample Post · In Moderation Queue",
  },
];

const categories = [
  "Classroom AI Strategies",
  "Ethics & Academic Integrity",
  "Curriculum & Subject Guides",
  "Projects & Experiments",
];

function StatusBadge({ status }: { status: PostStatus }) {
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
        <XCircle size={14} /> Not Approved
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
      <Clock size={14} /> Pending Review
    </span>
  );
}

export function MyPostsManager() {
  const [posts, setPosts] = useState<MemberPost[]>(initialPosts);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [content, setContent] = useState("");

  const handleCreatePost = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newPost: MemberPost = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      category,
      content: content.trim(),
      status: "pending", // All new posts require moderator approval
      createdAt: "Just now · Pending Moderator Review",
    };

    setPosts((prev) => [newPost, ...prev]);
    setTitle("");
    setContent("");
  };

  const handleDelete = (id: string) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Create Post Form */}
      <form onSubmit={handleCreatePost} className="card space-y-5 p-6 sm:p-8">
        <div>
          <h2 className="text-lg font-bold text-navy">Submit a New Post</h2>
          <p className="mt-1 text-sm text-slate-600">
            Every submitted post enters the{" "}
            <span className="font-semibold text-navy">Pending Review</span>{" "}
            queue for moderator approval before becoming visible to the
            community.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="post-title"
              className="mb-2 block text-sm font-semibold text-navy"
            >
              Post Title
            </label>
            <input
              id="post-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Lesson idea for teaching AI bias"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
            />
          </div>

          <div>
            <label
              htmlFor="post-category"
              className="mb-2 block text-sm font-semibold text-navy"
            >
              Category
            </label>
            <select
              id="post-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="post-content"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Content
          </label>
          <textarea
            id="post-content"
            required
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your classroom experience, question, or teaching resource..."
            className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>

        <button type="submit" className="btn-primary">
          <Plus size={16} /> Submit for Moderation
        </button>
      </form>

      {/* Member's Posts List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-navy">
          Your Submitted Posts ({posts.length})
        </h2>

        {posts.length === 0 ? (
          <div className="card p-8 text-center text-sm text-slate-600">
            You have no posts yet. Submit one above to preview the moderation
            workflow.
          </div>
        ) : (
          posts.map((post) => (
            <article key={post.id} className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue">
                      {post.category}
                    </span>
                    <StatusBadge status={post.status} />
                  </div>
                  <h3 className="pt-2 text-lg font-bold text-navy">
                    {post.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(post.id)}
                  aria-label={`Delete post ${post.title}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {post.content}
              </p>
              <p className="mt-3 text-xs text-slate-400">{post.createdAt}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}