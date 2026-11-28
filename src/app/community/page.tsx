import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Lightbulb,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Explore AI Teachers Community (AITC) discussion spaces, topic categories, and how moderated educator conversations work.",
};

const categories = [
  {
    icon: BrainCircuit,
    name: "Classroom AI Strategies",
    description:
      "Practical ways to integrate AI into lesson planning, formative feedback, and differentiated instruction.",
  },
  {
    icon: ShieldCheck,
    name: "Ethics & Academic Integrity",
    description:
      "Discussions on responsible AI policies, citation norms, student data privacy, and assessment design.",
  },
  {
    icon: BookOpen,
    name: "Curriculum & Subject Guides",
    description:
      "Subject-specific ideas across STEM, humanities, languages, arts, and vocational education.",
  },
  {
    icon: Lightbulb,
    name: "Projects & Experiments",
    description:
      "Educator-led classroom pilots, student AI literacy projects, and lessons learned.",
  },
];

const sampleTopics = [
  {
    category: "Classroom AI Strategies",
    title: "Designing AI-resilient assignments that deepen critical thinking",
    summary:
      "Frameworks for structuring multi-step projects, oral reflections, and process portfolios alongside AI tools.",
  },
  {
    category: "Ethics & Academic Integrity",
    title: "Drafting a clear classroom AI use policy for high school students",
    summary:
      "How to communicate when AI assistance is encouraged, when it is restricted, and how students should disclose it.",
  },
  {
    category: "Curriculum & Subject Guides",
    title: "Introducing foundational AI concepts to non-technical learners",
    summary:
      "Hands-on analogies and unplugged activities that help students understand how language models and classifiers work.",
  },
];

export default function CommunityPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHeader
        badge="Community"
        title="A Trusted Space for Educator Conversations"
        description="Connect with teachers, lecturers, and researchers worldwide to ask questions, share classroom experiences, and learn together."
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/register" className="btn-primary">
            Apply to Join <ArrowRight size={16} />
          </Link>
          <Link href="/login" className="btn-secondary">
            Member Sign In
          </Link>
        </div>
      </PageHeader>

      {/* HOW MODERATION WORKS */}
      <section className="section-padding">
        <div className="container">
          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue text-white">
                <Users size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-navy">
                  Member-Verified &amp; Moderator-Reviewed Discussions
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700 sm:text-base">
                  To protect educator time and keep discussions constructive,
                  new registrations are reviewed by an administrator before
                  member posting is enabled, and every submitted post is
                  reviewed by a moderator before appearing publicly.
                </p>
              </div>
            </div>
          </div>

          {/* TOPIC CATEGORIES */}
          <div className="mt-16">
            <span className="section-label">
              <MessageCircle size={15} /> Discussion Spaces
            </span>
            <h2 className="section-title">Explore Topics by Category</h2>
            <p className="section-description">
              Conversations are organized into focused areas so you can quickly
              find insights relevant to your teaching context.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.name} className="card p-7">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue">
                      <Icon size={24} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-navy">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED DISCUSSION THEMES */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-label">
                <Sparkles size={15} /> Discussion Preview
              </span>
              <h2 className="section-title">What Educators Discuss at AITC</h2>
            </div>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:underline"
            >
              Join to start a discussion <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {sampleTopics.map((topic) => (
              <article key={topic.title} className="card flex flex-col p-7">
                <span className="inline-flex w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal">
                  {topic.category}
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug text-navy">
                  {topic.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                  {topic.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}