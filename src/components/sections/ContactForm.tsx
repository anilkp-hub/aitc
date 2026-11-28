"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="card p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal">
          <CheckCircle2 size={30} />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-navy">
          Message Preview Recorded
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
          Thank you, <span className="font-semibold text-navy">{name}</span>.
          Your inquiry under <span className="font-semibold text-navy">{topic}</span>{" "}
          validated successfully. Live email delivery will be connected once
          the backend phase is completed.
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setTopic("General Inquiry");
            setMessage("");
            setSubmitted(false);
          }}
          className="btn-secondary mt-7"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-6 p-7 sm:p-9">
      <div>
        <h2 className="text-xl font-bold text-navy">Send Us a Message</h2>
        <p className="mt-1 text-sm text-slate-600">
          Have a question, partnership idea, or workshop proposal? Reach out
          below.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@school.edu"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="mb-2 block text-sm font-semibold text-navy"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
        >
          <option value="General Inquiry">General Inquiry</option>
          <option value="Membership Questions">Membership Questions</option>
          <option value="Workshop or Event Proposal">
            Workshop or Event Proposal
          </option>
          <option value="Institutional Partnership">
            Institutional Partnership
          </option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-semibold text-navy"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help..."
          className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
        />
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send Message <Send size={16} />
      </button>
    </form>
  );
}