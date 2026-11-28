import type { ReactNode } from "react";

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHeader({
  badge,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-white">
      <div className="container py-14 sm:py-20">
        <span className="section-label">{badge}</span>

        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-navy sm:text-5xl sm:leading-[1.15]">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          {description}
        </p>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}