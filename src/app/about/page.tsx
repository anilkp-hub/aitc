import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Building2,
  GraduationCap,
  Microscope,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the AI Teachers Community (AITC), our mission, who we serve, and our commitment to responsible AI in education.",
};

const audience = [
  {
    icon: GraduationCap,
    title: "School Teachers",
    description:
      "Primary and secondary educators exploring practical ways to bring AI literacy and time-saving tools into everyday classrooms.",
  },
  {
    icon: BookOpen,
    title: "College Lecturers & Professors",
    description:
      "Higher-education faculty rethinking curriculum design, academic integrity, and research-informed AI pedagogy.",
  },
  {
    icon: Building2,
    title: "Educational Institutions",
    description:
      "Schools, colleges, and training organizations developing thoughtful AI policies and faculty readiness programs.",
  },
  {
    icon: BrainCircuit,
    title: "AI Enthusiasts",
    description:
      "Practitioners and lifelong learners passionate about how artificial intelligence can expand access to quality education.",
  },
  {
    icon: Users,
    title: "EdTech Professionals",
    description:
      "Instructional designers and learning technologists building educator-centered tools and workflows.",
  },
  {
    icon: Microscope,
    title: "Researchers & Students",
    description:
      "Academic researchers and students studying AI's impact on learning outcomes, equity, and pedagogy.",
  },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Verified Membership",
    description:
      "Every new member registration is reviewed by an administrator before full community access is granted, keeping discussions authentic and spam-free.",
  },
  {
    icon: Sparkles,
    title: "Moderated Quality Content",
    description:
      "Community posts and shared resources go through moderator review before publication so educators can rely on thoughtful, relevant contributions.",
  },
  {
    icon: BrainCircuit,
    title: "Responsible AI First",
    description:
      "We champion ethical, transparent, and human-centered AI practices that support teachers rather than replace human judgment.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      {/* <PageHeader
        badge="Urgent Concern"
        title="Unpaid Salaries of AI Teachers in Karnataka's Selected Government Schools"
        description="AI Teachers in selected government schools in Karnataka have not received their salaries since August. As a result, they are struggling to meet their daily expenses, while their issues are being intentionally ignored by officials."
      /> */}

      {/* ABOUT AITC: MISSION & VISION */}
      <section className="section-padding">
        <div className="container">
          <div className="mb-12 max-w-3xl">
            <span className="section-label">About AITC</span>
            <h2 className="section-title">
              Connecting Educators Worldwide Around Responsible AI
            </h2>
            <p className="section-description">
              AI Teachers Community (AITC) is a global platform built to help
              teachers, lecturers, and education leaders understand, evaluate,
              and apply artificial intelligence thoughtfully.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="card p-8 sm:p-10">
              <span className="section-label">Our Mission</span>
              <h3 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
                Empowering Every Educator to Navigate AI with Confidence
              </h3>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Artificial intelligence is reshaping how students learn and how
                educators teach. Our mission is to bridge the gap between rapid
                AI innovation and real classroom practice by providing a
                welcoming, evidence-minded community where educators learn from
                one another.
              </p>
            </div>

            <div className="card p-8 sm:p-10">
              <span className="section-label text-teal">Our Vision</span>
              <h3 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
                A Global Network Built on Collaboration and Ethics
              </h3>
              <p className="mt-4 text-base leading-8 text-slate-600">
                We envision a connected international community where teachers
                across regions and disciplines openly share lesson ideas,
                evaluate AI tools honestly, and shape the future of AI in
                education responsibly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Who AITC Is For</span>
            <h2 className="section-title">Built for the Education Ecosystem</h2>
            <p className="section-description mx-auto">
              Whether you are taking your first look at AI or leading
              institutional strategy, there is a place for you here.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-navy">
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

      {/* COMMUNITY STANDARDS */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Community Standards</span>
            <h2 className="section-title">Designed for Trust and Quality</h2>
            <p className="section-description mx-auto">
              AITC is intentionally structured to protect educator time and
              maintain high-signal, respectful discussions.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/register" className="btn-primary">
              Apply for Membership <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}