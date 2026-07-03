import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Reveal from "@/components/anime/Reveal";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Devfolio.",
};

const FAQ_ITEMS = [
  {
    question: "What is Devfolio?",
    answer:
      "Devfolio is a portfolio builder for developers. You sign in with Google or GitHub, add your projects, skills, and experience, pick a template, and publish a live portfolio page.",
  },
  {
    question: "Is Devfolio free?",
    answer:
      "Devfolio is free during early access. We may introduce paid plans in the future, but early users will be notified well in advance of any pricing changes.",
  },
  {
    question: "Do I need to know how to code to use Devfolio?",
    answer:
      "No. Devfolio is a no-code editor. You fill in forms, upload images, and toggle sections — the platform handles layout and styling through your chosen template.",
  },
  {
    question: "Can I use my own domain?",
    answer:
      "Custom domains are on our roadmap. Today, your portfolio is available at a Devfolio URL based on your username.",
  },
  {
    question: "How do I add projects with images?",
    answer:
      "From the dashboard, go to Projects and click Add project. You can upload a thumbnail via Cloudinary directly from the editor and link GitHub or live demo URLs.",
  },
  {
    question: "What templates are available?",
    answer:
      "There are three templates: Minimal (clean and light), Dark Pro (dark theme with accent colors), and Gradient (bold gradient hero). You can switch anytime without losing content.",
  },
  {
    question: "Can I download my resume as a PDF?",
    answer:
      "Yes. Devfolio generates a one-page PDF resume from your profile data. Use the Download resume action on your dashboard or visit /api/resume/[username].",
  },
  {
    question: "How does analytics work?",
    answer:
      "When someone views your published portfolio, Devfolio records the visit with device type and referrer. You can see totals and a 7-day chart on your dashboard and analytics page.",
  },
];

export default function FaqPage(): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(234_56%_60%_/_0.14),_transparent_55%)]" />
          <div className="container relative max-w-6xl py-24 sm:py-32">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl font-bold sm:text-4xl">
                Frequently asked questions
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                Everything you need to know about building and publishing your
                developer portfolio with Devfolio.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="container max-w-3xl py-24">
            <Reveal>
              <FaqAccordion items={FAQ_ITEMS} />
            </Reveal>

            <Reveal className="mt-14 text-center">
              <p className="text-muted-foreground">
                Still have questions?{" "}
                <Link href="/contact" className="text-primary hover:underline">
                  Get in touch
                </Link>
                .
              </p>
              <Button asChild className="mt-6">
                <Link href="/register">
                  Start building <ArrowRight className="h-4 w-4" />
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
