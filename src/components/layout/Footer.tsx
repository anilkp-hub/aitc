import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="container py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
              Empowering educators worldwide to explore, understand, and
              responsibly use artificial intelligence in education.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Explore
            </h2>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-slate-600">
              <li>
                <Link
                  href="/about"
                  className="rounded transition hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  className="rounded transition hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Community
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="rounded transition hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="rounded transition hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  AI Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="rounded transition hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Events
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Get Involved
            </h2>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-slate-600">
              <li>
                <Link
                  href="/register"
                  className="rounded transition hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Become a Member
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="rounded transition hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="rounded transition hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-border pt-7 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} AI Teachers Community. All rights reserved.</p>
          <p>Empowering Educators. Transforming Learning.</p>
        </div>
      </div>
    </footer>
  );
}