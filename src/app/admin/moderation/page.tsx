import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { PostModerationQueue } from "@/components/sections/PostModerationQueue";

export const metadata: Metadata = {
  title: "Post Moderation",
  description:
    "Review and approve or reject community posts before publication on AITC.",
};

export default function AdminModerationPage() {
  return (
    <DashboardShell
      area="admin"
      title="Post Moderation"
      subtitle="Review member-submitted posts before they become publicly visible to the community."
    >
      <PostModerationQueue />
    </DashboardShell>
  );
}