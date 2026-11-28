import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { ProfileForm } from "@/components/sections/ProfileForm";

export const metadata: Metadata = {
  title: "My Profile",
  description:
    "View and update your AI Teachers Community (AITC) educator profile.",
};

export default function ProfilePage() {
  return (
    <DashboardShell
      area="member"
      title="My Profile"
      subtitle="Keep your educator role, institution, and AI teaching interests up to date."
    >
      <ProfileForm />
    </DashboardShell>
  );
}