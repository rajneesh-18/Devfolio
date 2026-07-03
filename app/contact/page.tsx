import type { Metadata } from "next";
import { Mail } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Reveal from "@/components/anime/Reveal";
import ContactForm from "@/components/marketing/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Devfolio team.",
};

export default function ContactPage(): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(234_56%_60%_/_0.14),_transparent_55%)]" />
          <div className="container relative max-w-6xl py-24 sm:py-32">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl font-bold sm:text-4xl">Contact us</h1>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                Have a question, feedback, or partnership inquiry? We&apos;d love
                to hear from you.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="container max-w-6xl py-24">
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-12 lg:grid-cols-5">
              <Reveal className="lg:col-span-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5">
                  <Mail className="h-5 w-5" />
                </span>
                <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
                  Get in touch
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Whether you need help with your portfolio, want to report a
                  bug, or are interested in collaborating — drop us a message.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  We typically respond within a few business days.
                </p>
              </Reveal>

              <Reveal className="lg:col-span-3">
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
