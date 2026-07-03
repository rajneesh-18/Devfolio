import Link from "next/link";
import {
  ArrowRight,
  Palette,
  FolderKanban,
  BarChart3,
  FileDown,
  Globe,
  Wrench,
  UserPlus,
  Rocket,
} from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import HeroCanvas from "@/components/three/HeroCanvas";
import AnimatedHeading from "@/components/anime/AnimatedHeading";
import Reveal from "@/components/anime/Reveal";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    Icon: Palette,
    title: "Beautiful templates",
    description: "Minimal, Dark Pro and Gradient designs, switchable anytime.",
  },
  {
    Icon: FolderKanban,
    title: "Project showcase",
    description: "Add projects with images, tech tags and live links.",
  },
  {
    Icon: Wrench,
    title: "Skills & experience",
    description: "Highlight your stack and career timeline.",
  },
  {
    Icon: BarChart3,
    title: "Built-in analytics",
    description: "Track visits by device, referrer and day.",
  },
  {
    Icon: FileDown,
    title: "One-click resume",
    description: "Export a clean PDF resume from your data.",
  },
  {
    Icon: Globe,
    title: "Publish instantly",
    description: "Share your portfolio at devfolio.app/you.",
  },
];

const STATS = [
  { value: "3", label: "Templates" },
  { value: "1-click", label: "PDF resume" },
  { value: "100%", label: "Free & open" },
  { value: "∞", label: "Projects & skills" },
];

const STEPS = [
  {
    Icon: UserPlus,
    title: "Sign in",
    description: "Connect with Google or GitHub — your profile is auto-created.",
  },
  {
    Icon: Palette,
    title: "Customize",
    description: "Pick a template, add projects, skills and experience.",
  },
  {
    Icon: Rocket,
    title: "Publish",
    description: "Flip the switch and share your live portfolio link.",
  },
];

const TEMPLATES = [
  { name: "Minimal", className: "bg-white text-slate-400" },
  { name: "Dark Pro", className: "bg-[#0f0f0f] text-emerald-400" },
  {
    name: "Gradient",
    className: "bg-gradient-to-br from-purple-600 to-blue-500 text-white",
  },
];

export default function LandingPage(): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <HeroCanvas />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_hsl(234_56%_60%_/_0.14),_transparent_55%)]" />

          <div className="container flex max-w-6xl flex-col items-center py-32 text-center sm:py-40">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[13px] text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              The portfolio builder for developers
            </span>

            <AnimatedHeading
              text="Build a portfolio that gets you hired"
              highlightFrom={4}
              className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl"
            />

            <Reveal delay={300}>
              <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                Gorgeous templates, project management, skills, analytics and a
                downloadable resume — everything you need in one place.
              </p>
            </Reveal>

            <Reveal
              delay={450}
              stagger
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
            >
              <Button asChild>
                <Link href="/register">
                  Get started free <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/15 bg-transparent hover:bg-white/5"
              >
                <Link href="/login">Log in</Link>
              </Button>
            </Reveal>

            <Reveal delay={650}>
              <p className="mt-6 text-xs text-muted-foreground/70">
                No credit card required · Sign in with Google or GitHub
              </p>
            </Reveal>
          </div>

          {/* Stats */}
          <div className="border-t border-white/10">
            <div className="container grid max-w-6xl grid-cols-2 gap-6 py-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-semibold tracking-tight text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-white/10">
          <div className="container max-w-6xl py-28">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Everything you need to stand out
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Powerful features designed specifically for developers.
              </p>
            </Reveal>

            <Reveal
              stagger
              className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {FEATURES.map(({ Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-white/20"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-medium tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-white/10 bg-white/[0.02]">
          <div className="container max-w-6xl py-28">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Live in three steps
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                From sign-in to a published portfolio in minutes.
              </p>
            </Reveal>

            <Reveal
              stagger
              className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {STEPS.map(({ Icon, title, description }, index) => (
                <div
                  key={title}
                  className="rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-white/20"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-[13px] font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <h3 className="mt-5 text-base font-medium tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Templates */}
        <section className="border-t border-white/10">
          <div className="container max-w-6xl py-28">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Pick your favourite template
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Switch between designs anytime — your content stays the same.
              </p>
            </Reveal>

            <Reveal
              stagger
              className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {TEMPLATES.map((template) => (
                <div
                  key={template.name}
                  className="overflow-hidden rounded-lg border border-white/10 bg-white/5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-white/20"
                >
                  <div
                    className={`flex h-44 items-center justify-center text-lg font-medium ${template.className}`}
                  >
                    {template.name}
                  </div>
                  <div className="p-4 text-center text-sm font-medium text-muted-foreground">
                    {template.name}
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden border-t border-white/10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(234_56%_60%_/_0.12),_transparent_60%)]" />
          <Reveal className="container max-w-3xl py-28 text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to show the world what you build?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              Create your free Devfolio account and publish your portfolio
              today.
            </p>
            <Button asChild className="mt-8">
              <Link href="/register">
                Start building <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
