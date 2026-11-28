"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Save } from "lucide-react";

const roleOptions = [
  "School Teacher",
  "College Lecturer / Professor",
  "Educational Institution Representative",
  "EdTech Professional",
  "Researcher / Student",
  "AI Enthusiast",
];

export function ProfileForm() {
  const [fullName, setFullName] = useState("Sample Educator");
  const [role, setRole] = useState(roleOptions[0]);
  const [institution, setInstitution] = useState("Demo High School");
  const [region, setRegion] = useState("Global");
  const [bio, setBio] = useState(
    "Exploring practical and ethical ways to integrate AI literacy into classroom instruction."
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavedNotice(true);
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-6 p-7 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="profile-name"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Full Name
          </label>
          <input
            id="profile-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setSavedNotice(false);
            }}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>

        <div>
          <label
            htmlFor="profile-role"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Educator Role
          </label>
          <select
            id="profile-role"
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setSavedNotice(false);
            }}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          >
            {roleOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="profile-institution"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            School / Institution
          </label>
          <input
            id="profile-institution"
            type="text"
            value={institution}
            onChange={(e) => {
              setInstitution(e.target.value);
              setSavedNotice(false);
            }}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>

        <div>
          <label
            htmlFor="profile-region"
            className="mb-2 block text-sm font-semibold text-navy"
          >
            Country / Region
          </label>
          <input
            id="profile-region"
            type="text"
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setSavedNotice(false);
            }}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="profile-bio"
          className="mb-2 block text-sm font-semibold text-navy"
        >
          Teaching &amp; AI Interests
        </label>
        <textarea
          id="profile-bio"
          rows={4}
          value={bio}
          onChange={(e) => {
            setBio(e.target.value);
            setSavedNotice(false);
          }}
          className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/20"
        />
      </div>

      {savedNotice && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal"
        >
          <CheckCircle2 size={18} />
          <span>
            Profile preview updated! Database saving will be wired in the
            Supabase phase.
          </span>
        </div>
      )}

      <button type="submit" className="btn-primary">
        <Save size={16} /> Save Profile
      </button>
    </form>
  );
}