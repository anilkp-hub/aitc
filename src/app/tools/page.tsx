import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Languages,
  LayoutGrid,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "AI Tools Directory",
  description:
    "Discover AI tools for lesson planning, research, accessibility, and classroom productivity evaluated through an educator lens.",
};

const toolCategories = [
  {
    icon: Sparkles,
    title: "Lesson Planning & Drafting",
    description:
      "Tools that help educators brainstorm activity ideas, scaffold reading levels, and draft unit outlines.",
  },
  {
    icon: LayoutGrid,
    title: "Slides, Visuals & Media",
    description:
      "Assistants for creating diagrams, presentation layouts, and visual aids for diverse learners.",
  },
  {
    icon: Languages,
    title: "Accessibility & Translation",
    description:
      "Tools supporting multilingual classrooms, live captioning, text-to-speech, and simplified summaries.",
  },
  {
    icon: Search,
    title: "Research & Citations",
    description:
      "Academic search and literature-mapping tools that help educators and older students verify sources.",
  },
];

const evaluationCriteria = [
  "Clear student data privacy and institutional compliance policies",
  "Transparent outputs that allow teachers to verify accuracy",
  "Age-appropriate safeguards and accessible interface design",
  "Genuine pedagogical value rather than novelty",
];

export default function ToolsPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHeader
        badge="AI Tools Directory"
        title="Discover AI Tools Built for Teaching & Learning"
        description="Explore categories of AI tools used by educators worldwide, paired with practical criteria for evaluating safety, privacy, and classroom fit."
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/register" className="btn-primary">
            Join to Recommend a Tool <ArrowRight size={16} />
          </Link>
          <Link href="/resources" className="btn-secondary">
            View Teaching Guides
          </Link>
        </div>
      </PageHeader>

      {/* TOOL CATEGORIES */}
      <section className="section-padding">
        <div className="container">
          <span className="section-label">
            <Bot size={15} /> Tool Categories
          </span>
          <h2 className="section-title">Browse by Classroom Need</h2>
          <p className="section-description">
            As the AITC directory grows, approved members will be able to
            submit and review tools—each checked by moderators before
            publication.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {toolCategories.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RESPONSIBLE EVALUATION CHECKLIST */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="card grid gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="section-label text-teal">
                <ShieldCheck size={15} /> Responsible Selection
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">
                How AITC Evaluates Educational AI Tools
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Before adopting any AI tool with students or colleagues, we
                encourage educators to review these core standards.
              </p>
            </div>

            <ul className="space-y-4">
              {evaluationCriteria.map((criterion) => (
                <li
                  key={criterion}
                  className="flex items-start gap-3 rounded-xl border border-border bg-background p-4 text-sm font-medium text-navy"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-teal"
                  />
                  <span>{criterion}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}