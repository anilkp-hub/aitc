import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Globe2,
  Presentation,
  Users,
  Video,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Events & Workshops",
  description:
    "Explore AI Teachers Community (AITC) webinars, hands-on workshops, educator roundtables, and global learning events.",
};

const eventFormats = [
  {
    icon: Video,
    title: "Live Webinars",
    description:
      "Interactive sessions led by experienced educators and researchers exploring practical AI topics in teaching.",
  },
  {
    icon: Presentation,
    title: "Hands-On Workshops",
    description:
      "Step-by-step guided sessions where teachers practice building lesson plans, rubrics, and AI literacy activities.",
  },
  {
    icon: Users,
    title: "Educator Roundtables",
    description:
      "Small-group discussions focused on shared challenges across grade levels, subjects, and institutional policies.",
  },
  {
    icon: Globe2,
    title: "Global Community Meetups",
    description:
      "Cross-regional online gatherings connecting educators across time zones to exchange ideas and collaborate.",
  },
];

export default function EventsPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHeader
        badge="Events & Workshops"
        title="Learn Together Through Live Sessions & Workshops"
        description="Participate in interactive webinars, practical workshops, and global educator roundtables focused on AI in education."
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/register" className="btn-primary">
            Join for Event Access <ArrowRight size={16} />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Propose a Workshop
          </Link>
        </div>
      </PageHeader>

      {/* EVENT FORMATS */}
      <section className="section-padding">
        <div className="container">
          <span className="section-label">
            <CalendarDays size={15} /> Session Formats
          </span>
          <h2 className="section-title">Ways to Participate</h2>
          <p className="section-description">
            Our programming is designed for working educators—practical,
            collaborative, and accessible across time zones.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {eventFormats.map((item) => {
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

      {/* UPCOMING SCHEDULE NOTICE */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <span className="section-label text-teal">Event Calendar</span>
              <h2 className="mt-3 text-2xl font-bold text-navy">
                Upcoming Sessions Will Appear Here
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                As our community member portal launches, approved members will
                be able to RSVP to upcoming workshops and view session
                recordings right from this page.
              </p>
            </div>

            <Link href="/register" className="btn-primary shrink-0">
              Become a Member <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}