import type { Metadata } from "next";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Reveal from "@/components/anime/Reveal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Devfolio terms of service.",
};

/*
 * PLACEHOLDER LEGAL TEXT — These terms of service are a template only.
 * Have them reviewed and approved by a qualified attorney before going live
 * or relying on them for legal protection.
 */

export default function TermsPage(): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(234_56%_60%_/_0.14),_transparent_55%)]" />
          <div className="container relative max-w-6xl py-24 sm:py-32">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl font-bold sm:text-4xl">
                Terms of Service
              </h1>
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
                1. Acceptance of terms
              </h2>
              <p className="mt-3 leading-relaxed">
                By accessing or using Devfolio, you agree to these Terms of
                Service. If you do not agree, do not use the service.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                2. Description of service
              </h2>
              <p className="mt-3 leading-relaxed">
                Devfolio provides tools to create, customize, and publish
                developer portfolio pages. Features, pricing, and availability
                may change over time, including during early access.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                3. User accounts
              </h2>
              <p className="mt-3 leading-relaxed">
                You are responsible for maintaining the security of your account
                and for all activity under it. You must provide accurate
                information and comply with applicable laws when using the
                platform.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                4. Your content
              </h2>
              <p className="mt-3 leading-relaxed">
                You retain ownership of content you upload or create on Devfolio.
                By publishing a portfolio, you grant us a limited license to
                host, display, and distribute that content solely to operate the
                service. You must not upload unlawful, infringing, or harmful
                content.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                5. Acceptable use
              </h2>
              <p className="mt-3 leading-relaxed">
                You may not misuse Devfolio, attempt unauthorized access, scrape
                the service in violation of our policies, or use the platform to
                distribute malware or spam.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                6. Disclaimer and limitation of liability
              </h2>
              <p className="mt-3 leading-relaxed">
                Devfolio is provided &quot;as is&quot; without warranties of any
                kind. To the fullest extent permitted by law, we are not liable
                for indirect, incidental, or consequential damages arising from
                your use of the service.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                7. Changes and termination
              </h2>
              <p className="mt-3 leading-relaxed">
                We may update these terms or discontinue features with notice
                where required. We may suspend or terminate accounts that violate
                these terms. You may stop using Devfolio at any time.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">8. Contact</h2>
              <p className="mt-3 leading-relaxed">
                Questions about these terms? Use our contact form at /contact.
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
