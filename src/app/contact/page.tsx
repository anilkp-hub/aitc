import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageSquare, Users } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the AI Teachers Community (AITC) team for membership questions, workshop proposals, or partnerships.",
};

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <PageHeader
        badge="Contact"
        title="Get in Touch with AITC"
        description="Questions about joining, proposing a workshop, or collaborating with our educator network? We would love to hear from you."
      />

      <section className="section-padding">
        <div className="container grid gap-10 lg:grid-cols-3">
          {/* LEFT INFO CARDS */}
          <div className="space-y-6">
            <div className="card p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue">
                <Users size={22} />
              </div>
              <h2 className="mt-4 text-lg font-bold text-navy">
                Membership Applications
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Interested in joining AITC? Submit your application on the{" "}
                <Link href="/register" className="font-semibold text-blue hover:underline">
                  registration page
                </Link>{" "}
                for administrator review.
              </p>
            </div>

            <div className="card p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal">
                <MessageSquare size={22} />
              </div>
              <h2 className="mt-4 text-lg font-bold text-navy">
                Workshops &amp; Partnerships
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Educators and institutions interested in hosting a session or
                collaborating can share details using the contact form.
              </p>
            </div>

            <div className="card p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue">
                <Mail size={22} />
              </div>
              <h2 className="mt-4 text-lg font-bold text-navy">
                Response Time
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Our volunteer and moderation team reviews messages and new
                member applications regularly.
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}