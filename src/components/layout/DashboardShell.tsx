"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  LayoutDashboard,
  ShieldCheck,
  User,
  Users,
  ClipboardCheck,
} from "lucide-react";

interface DashboardShellProps {
  area: "member" | "admin";
  title: string;
  subtitle: string;
  children: ReactNode;
}

const memberLinks = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Profile", href: "/dashboard/profile", icon: User },
  { label: "My Posts", href: "/dashboard/my-posts", icon: FileText },
];

const adminLinks = [
  { label: "Admin Overview", href: "/admin", icon: ShieldCheck },
  { label: "Member Approvals", href: "/admin/users", icon: Users },
  { label: "Post Moderation", href: "/admin/moderation", icon: ClipboardCheck },
];

export function DashboardShell({
  area,
  title,
  subtitle,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const links = area === "admin" ? adminLinks : memberLinks;

  return (
    <main className="bg-background py-10 text-foreground sm:py-14">
      <div className="container">
        {/* Showcase Mode Banner */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 px-5 py-3.5 text-xs sm:text-sm">
          <p className="font-medium text-navy">
            <span className="font-bold text-blue">UI Showcase Mode:</span>{" "}
            Interactive preview using sample data (database integration comes
            later).
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className={`font-semibold transition ${
                area === "member"
                  ? "text-blue underline"
                  : "text-slate-600 hover:text-blue"
              }`}
            >
              Member View
            </Link>
            <span className="text-slate-300">|</span>
            <Link
              href="/admin"
              className={`font-semibold transition ${
                area === "admin"
                  ? "text-blue underline"
                  : "text-slate-600 hover:text-blue"
              }`}
            >
              Admin View
            </Link>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          {/* Sidebar Navigation */}
          <aside aria-label="Dashboard navigation" className="lg:col-span-1">
            <nav className="card flex flex-row gap-2 overflow-x-auto p-3 lg:flex-col">
              {links.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-blue text-white"
                        : "text-slate-600 hover:bg-slate-50 hover:text-navy"
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                {title}
              </h1>
              <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
                {subtitle}
              </p>
            </div>

            {children}
          </div>
        </div>
      </div>
    </main>
  );
}