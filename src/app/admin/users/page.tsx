import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { MemberApprovalQueue } from "@/components/sections/MemberApprovalQueue";

export const metadata: Metadata = {
  title: "Member Approvals",
  description:
    "Review pending educator registrations and approve or reject memberships on AITC.",
};

export default function AdminUsersPage() {
  return (
    <DashboardShell
      area="admin"
      title="Membership Approvals"
      subtitle="Review new registrations before granting access to member-only community features."
    >
      <MemberApprovalQueue />
    </DashboardShell>
  );
}