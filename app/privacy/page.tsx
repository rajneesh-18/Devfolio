import type { Metadata } from "next";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Reveal from "@/components/anime/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Devfolio privacy policy.",
};

/*
 * PLACEHOLDER LEGAL TEXT — This privacy policy is a template only.
 * Have it reviewed and approved by a qualified attorney before going live
 * or relying on it for compliance (GDPR, CCPA, etc.).
 */

export default function PrivacyPage(): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(234_56%_60%_/_0.14),_transparent_55%)]" />
          <div className="container relative max-w-6xl py-24 sm:py-32">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
              <p className="mt-4 text-[15px] text-white/70">
                Last updated: July 3, 2026
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-white/10">
          <Reveal className="container max-w-3xl space-y-8 py-24 text-muted-foreground">
            <div>
              <h2 className="text-xl font-bold text-foreground">
                1. Introduction
              </h2>
              <p className="mt-3 leading-relaxed">
                Devfolio (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;)
                operates the Devfolio portfolio builder platform. This Privacy
                Policy explains how we collect, use, and protect your
                information when you use our service.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                2. Information we collect
              </h2>
              <p className="mt-3 leading-relaxed">
                We collect information you provide directly, such as your name,
                email address, profile details, portfolio content, and messages
                sent through our contact form. When you sign in with Google or
                GitHub, we receive basic profile information from those
                providers. We also collect usage data such as page views on
                published portfolios and analytics events.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                3. How we use your information
              </h2>
              <p className="mt-3 leading-relaxed">
                We use your information to provide and improve Devfolio, authenticate
                your account, display your public portfolio, generate analytics,
                respond to contact inquiries, and communicate service updates.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                4. Data sharing
              </h2>
              <p className="mt-3 leading-relaxed">
                We do not sell your personal information. We may share data with
                service providers who help us operate the platform (e.g., hosting,
                database, image storage, authentication) under appropriate
                contractual safeguards.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                5. Data retention
              </h2>
              <p className="mt-3 leading-relaxed">
                We retain your account and portfolio data while your account is
                active. You may request deletion of your account by contacting
                us. Contact form submissions are retained as needed to respond
                to inquiries.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                6. Your rights
              </h2>
              <p className="mt-3 leading-relaxed">
                Depending on your location, you may have rights to access, correct,
                delete, or export your personal data. Contact us to exercise these
                rights.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">7. Contact</h2>
              <p className="mt-3 leading-relaxed">
                For privacy-related questions, please use our contact form at
                /contact or email the address listed on that page.
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
