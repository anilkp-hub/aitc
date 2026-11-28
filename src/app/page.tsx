import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  GraduationCap,
  Users,
  BookOpen,
  Lightbulb,
  Globe2,
  Sparkles,
  ShieldCheck,
  CalendarDays,
  MessageCircle,
  Bot,
} from "lucide-react";

const benefits = [
  {
    icon: BrainCircuit,
    title: "Learn AI",
    description:
      "Discover practical AI tools, techniques and applications that transform teaching and learning.",
  },
  {
    icon: Users,
    title: "Connect Educators",
    description:
      "Connect with teachers, researchers and AI enthusiasts from around the world.",
  },
  {
    icon: BookOpen,
    title: "Share Resources",
    description:
      "Explore teaching materials, lesson plans and educational resources created by the community.",
  },
  {
    icon: Lightbulb,
    title: "Innovate Together",
    description:
      "Exchange ideas and discover new ways to make education more engaging with AI.",
  },
];

const features = [
  {
    icon: MessageCircle,
    title: "Community Discussions",
    description:
      "Share experiences, discuss ideas and learn from educators worldwide.",
    link: "/community",
  },
  {
    icon: BookOpen,
    title: "Learning Resources",
    description:
      "Discover useful guides, tutorials and AI-powered teaching materials.",
    link: "/resources",
  },
  {
    icon: Bot,
    title: "AI Tools Directory",
    description:
      "Explore AI tools that can support teaching, learning and productivity.",
    link: "/tools",
  },
  {
    icon: CalendarDays,
    title: "Events & Workshops",
    description:
      "Participate in learning sessions, webinars and educational events.",
    link: "/events",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* HERO SECTION */}
      <section className="relative bg-white">
        <div className="absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-teal-100/40 blur-3xl" />

        <div className="container relative py-10 lg:py-16">
          {/* TOP BANNER: STATEMENT + OFFICIAL DEVELOPER PORTRAIT */}
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex-1">
              {/* <p className="text-3xl font-extrabold uppercase leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Since August with{" "}
                <span className="text-red-600">No Salary</span>
              </p> */}
              {/* <p className="text-3xl font-extrabold uppercase leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
                A I For{" "}
                <span className="text-blue">Future</span>
              </p> */}
            </div>

            <div className="flex shrink-0 items-center gap-4 self-end rounded-2xl border border-slate-200 border-t-4 border-t-navy bg-white px-5 py-3.5 shadow-md shadow-slate-900/5 lg:self-auto">
              <div className="text-right">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal">
                  Website Developer
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-navy">Anil</p>
                <p className="text-xs font-medium text-slate-500">
                  AI Teachers Community (AITC)
                </p>
              </div>
              <img
                src="https://lh3.googleusercontent.com/d/1s7jRbRffMb6oBXPgmYxhTfUH-E6_3-TV"
                alt="Anil — Website Developer, AI Teachers Community"
                className="h-20 w-20 shrink-0 rounded-xl border-2 border-navy/15 object-cover object-top shadow-sm"
              />
            </div>
          </div>

          <div className="grid items-center gap-16 pb-14 lg:grid-cols-2 lg:pb-20">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue">
                <Sparkles size={15} />
                A Global Community for AI in Education
              </div>

              <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-6xl">
                Empowering Educators.
                <span className="mt-2 block text-blue">
                  Transforming Learning.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                Welcome to the AI Teachers Community — a global space where
                educators and AI enthusiasts connect, collaborate and explore
                the future of AI-powered education.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="/register" className="btn-primary">
                  Become a Member <ArrowRight size={17} />
                </Link>

                <Link href="/community" className="btn-secondary">
                  Explore Community
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Globe2 size={17} className="text-teal" />
                  Global Community
                </div>

                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-teal" />
                  Responsible AI
                </div>
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-blue-100 to-teal-100 blur-xl" />

              <div className="relative rounded-[28px] border border-slate-200 bg-white p-7 shadow-2xl shadow-blue-900/10 sm:p-9">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">
                      THE FUTURE OF EDUCATION
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-navy">
                      Learn. Connect. Innovate.
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue">
                    <BrainCircuit size={27} />
                  </div>
                </div>

                <div className="my-8 flex items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-blue-700 py-12">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute h-44 w-44 rounded-full border border-white/20" />
                    <div className="absolute h-32 w-32 rounded-full border border-white/20" />

                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-blue shadow-xl">
                      <GraduationCap size={56} strokeWidth={1.6} />
                    </div>

                    <Sparkles className="absolute -right-9 -top-5 text-amber-300" size={25} />
                    <BrainCircuit className="absolute -bottom-7 -left-9 text-cyan-200" size={28} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-center">
                    <Users className="mx-auto text-blue" size={21} />
                    <p className="mt-2 text-xs font-semibold text-navy">Connect</p>
                  </div>

                  <div className="rounded-xl bg-teal-50 p-3 text-center">
                    <BookOpen className="mx-auto text-teal" size={21} />
                    <p className="mt-2 text-xs font-semibold text-navy">Learn</p>
                  </div>

                  <div className="rounded-xl bg-indigo-50 p-3 text-center">
                    <Lightbulb className="mx-auto text-indigo-600" size={21} />
                    <p className="mt-2 text-xs font-semibold text-navy">Innovate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section-padding">
        <div className="container text-center">
          <span className="section-label">
            <Sparkles size={15} /> ABOUT AITC
          </span>

          <h2 className="section-title">
            A Community Built for the Future of Education
          </h2>

          <p className="section-description mx-auto">
            Artificial intelligence is creating new possibilities in
            education. AITC brings educators and technology enthusiasts
            together to explore these opportunities responsibly and
            collaboratively.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="card p-7 text-left">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-navy">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMUNITY FEATURES */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center">
            <span className="section-label">EXPLORE AITC</span>

            <h2 className="section-title">
              Everything You Need to Grow
            </h2>

            <p className="section-description mx-auto">
              Discover opportunities to learn, collaborate and contribute
              to the global AI education ecosystem.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  href={item.link}
                  key={item.title}
                  className="card group p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-navy">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue">
                    Explore <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container">
          <div className="relative overflow-hidden rounded-[28px] bg-navy px-7 py-16 text-center sm:px-16">
            <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl" />

            <div className="relative">
              <Sparkles className="mx-auto text-cyan-300" size={32} />

              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Be Part of the Future of AI in Education
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                Connect with a global community of educators, exchange
                knowledge and discover new possibilities for teaching
                and learning.
              </p>

              <Link
                href="/register"
                className="mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-bold text-navy transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Join AI Teachers Community <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}