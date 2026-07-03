import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Users, Zap } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Reveal from "@/components/anime/Reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn what Devfolio is, why we built it, and who it is for.",
};

const VALUES = [
  {
    Icon: Target,
    title: "Built for developers",
    description:
      "Devfolio is a portfolio builder designed around how developers actually work — projects, skills, GitHub links, and a downloadable resume.",
  },
  {
    Icon: Zap,
    title: "Ship faster",
    description:
      "Pick a template, fill in your details, and publish in minutes. No wrestling with static site generators or custom CSS.",
  },
  {
    Icon: Users,
    title: "Made to get you hired",
    description:
      "Clean public pages, analytics, and professional templates help recruiters and hiring managers see what you build.",
  },
];

export default function AboutPage(): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(234_56%_60%_/_0.14),_transparent_55%)]" />
          <div className="container relative max-w-6xl py-24 sm:py-32">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl font-bold sm:text-4xl">
                About Devfolio
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                A modern portfolio builder that helps developers showcase their
                work, skills, and experience — without starting from scratch.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="container max-w-6xl py-24">
            <Reveal className="mx-auto max-w-3xl">
              <h2 className="text-3xl font-bold sm:text-4xl">
                What is Devfolio?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Devfolio is a personal developer portfolio platform. Sign in
                with Google or GitHub, customize your profile, add projects and
                skills, choose from three templates, and publish a live page at
                your unique URL.
              </p>
              <p className="mt-4 text-muted-foreground">
                Built-in analytics show who visits your portfolio, and a
                one-click PDF resume exports your data into a clean document
                ready to share.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-white/10 bg-white/[0.02]">
          <div className="container max-w-6xl py-24">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold sm:text-4xl">
                Why we built it
              </h2>
              <p className="mt-3 text-muted-foreground">
                Developers deserve a portfolio tool that feels as polished as the
                products they ship.
              </p>
            </Reveal>

            <Reveal
              stagger
              className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {VALUES.map(({ Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-white/20"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5">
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

        <section className="border-t border-white/10">
          <div className="container max-w-6xl py-24">
            <Reveal className="mx-auto max-w-3xl">
              <h2 className="text-3xl font-bold sm:text-4xl">Who it&apos;s for</h2>
              <p className="mt-4 text-muted-foreground">
                Devfolio is for software engineers, bootcamp graduates, open-source
                contributors, and anyone who wants a professional online presence
                without maintaining a custom site.
              </p>
              <p className="mt-4 text-muted-foreground">
                Whether you&apos;re job hunting, freelancing, or building your
                personal brand, Devfolio gives you a focused place to tell your
                story.
              </p>
              <Button asChild className="mt-8">
                <Link href="/register">
                  Get started <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
