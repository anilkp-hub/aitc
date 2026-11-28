import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { MyPostsManager } from "@/components/sections/MyPostsManager";

export const metadata: Metadata = {
  title: "My Posts",
  description:
    "Submit new community posts and track moderation approval status on AITC.",
};

export default function MyPostsPage() {
  return (
    <DashboardShell
      area="member"
      title="My Posts"
      subtitle="Create new community posts and track whether they are pending review or approved."
    >
      <MyPostsManager />
    </DashboardShell>
  );
}