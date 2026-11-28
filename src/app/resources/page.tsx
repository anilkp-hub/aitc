import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Download,
  FileText,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Learning Resources",
  description:
    "Explore AI lesson plans, teaching guides, assessment frameworks, and downloadable PDF notes curated for educators.",
};

const downloadableNotes = [
  {
    title: "Class 9 Artificial Intelligence — Concise Master Notes",
    badge: "PDF · 40 Pages · Free Download",
    description:
      "Complete study and revision resource covering AI Reflection, Project Cycle & Ethics, Data Literacy, Math for AI, Introduction to Generative AI, Quick Revision, and Glossary.",
    fileUrl:
      "https://drive.google.com/uc?export=download&id=17h8NdHzpKXtOFxhgjdr7m-Q9eokvcjMh",
  },
];

const resourceCategories = [
  {
    icon: BookOpen,
    title: "Lesson Plans & Activities",
    description:
      "Ready-to-adapt classroom activities introducing AI concepts across grade levels and subjects.",
  },
  {
    icon: GraduationCap,
    title: "AI Literacy Guides",
    description:
      "Clear primers explaining how generative AI, machine learning, and data systems work.",
  },
  {
    icon: ClipboardCheck,
    title: "Assessment & Rubrics",
    description:
      "Practical frameworks for designing authentic assessments and evaluating AI-assisted work.",
  },
  {
    icon: ShieldCheck,
    title: "Policy & Ethics Templates",
    description:
      "Sample syllabus statements, classroom guidelines, and student privacy checklists.",
  },
];

const starterResources = [
  {
    category: "AI Literacy Guide",
    audience: "All Educators",
    title: "Getting Started with AI in the Classroom: A Practical Primer",
    description:
      "An introductory guide covering core AI terminology, realistic classroom use cases, and common pitfalls to avoid.",
  },
  {
    category: "Policy & Ethics",
    audience: "Schools & Colleges",
    title: "Classroom AI Use & Disclosure Syllabus Template",
    description:
      "Adaptable policy language defining clear expectations for when and how students may use AI tools.",
  },
  {
    category: "Assessment & Rubrics",
    audience: "Secondary & Higher Ed",
    title: "Evaluating Critical Thinking in an AI-Enabled Classroom",
    description:
      "Strategies for process-focused grading, reflective checkpoints, and oral verification.",
  },
  {
    category: "Lesson Plan",
    audience: "Grades 6–12",
    title: "How Do Machines Learn? Unplugged Classroom Activity",
    description:
      "A 45-minute non-digital lesson helping students understand training data, patterns, and bias.",
  },
];

export default function ResourcesPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHeader
        badge="Resources"
        title="Practical Guides & Teaching Materials"
        description="Explore educator-focused guides, downloadable PDF notes, lesson frameworks, and responsible AI templates designed for real classrooms."
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/register" className="btn-primary">
            Join to Share Resources <ArrowRight size={16} />
          </Link>
          <Link href="/tools" className="btn-secondary">
            Browse AI Tools
          </Link>
        </div>
      </PageHeader>

      {/* DOWNLOADABLE PDF NOTES (PUBLIC, NO LOGIN REQUIRED) */}
      <section className="section-padding">
        <div className="container">
          <h2 className="section-title">Downloadable Study Notes</h2>
          <p className="section-description">
            Open-access PDF notes available for any visitor, teacher, or
            student to download directly from the cloud—no sign-in required.
          </p>

          <div className="mt-10 grid gap-6">
            {downloadableNotes.map((note) => (
              <div
                key={note.title}
                className="card flex flex-col justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-8"
              >
                <div className="max-w-2xl">
                  <span className="inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal">
                    {note.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-navy">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {note.description}
                  </p>
                </div>

                <a
                  href={note.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary shrink-0"
                >
                  <Download size={16} /> Download PDF
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESOURCE CATEGORIES */}
      <section className="section-padding bg-white">
        <div className="container">
          <span className="section-label">
            <FileText size={15} /> Resource Library
          </span>
          <h2 className="section-title">Organized for Busy Educators</h2>
          <p className="section-description">
            Every shared resource in AITC goes through moderator review to
            ensure clarity, accuracy, and classroom relevance.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {resourceCategories.map((item) => {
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

      {/* CURATED STARTER RESOURCES */}
      <section className="section-padding">
        <div className="container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-label">
                <Sparkles size={15} /> Starter Collection
              </span>
              <h2 className="section-title">Featured Educator Guides</h2>
            </div>
            <Link
              href="/community"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:underline"
            >
              Discuss in Community <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {starterResources.map((resource) => (
              <article key={resource.title} className="card p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue">
                    {resource.category}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {resource.audience}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-navy">
                  {resource.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {resource.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}