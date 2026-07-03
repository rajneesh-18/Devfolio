import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Reveal from "@/components/anime/Reveal";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Devfolio pricing — free during early access.",
};

const FEATURES = [
  "Unlimited projects & skills",
  "3 portfolio templates",
  "Built-in analytics",
  "One-click PDF resume",
  "Google & GitHub sign-in",
  "Publish to a public URL",
];

export default function PricingPage(): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(234_56%_60%_/_0.14),_transparent_55%)]" />
          <div className="container relative max-w-6xl py-24 sm:py-32">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h1 className="text-3xl font-bold sm:text-4xl">
                Simple, transparent pricing
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                Devfolio is free during early access. Build and publish your
                portfolio at no cost while we refine the product.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="container max-w-6xl py-24">
            <Reveal className="mx-auto max-w-md">
              <Card className="border-white/10 bg-white/5">
                <CardHeader className="pb-2 text-center">
                  <span className="mx-auto mb-3 inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Early access
                  </span>
                  <CardTitle className="text-2xl font-bold tracking-tight">
                    Free
                  </CardTitle>
                  <CardDescription className="text-[15px]">
                    Full access while Devfolio is in early access. Paid tiers may
                    be introduced later — existing users will be notified in
                    advance.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 px-8 pb-8 pt-4">
                  <div className="text-center">
                    <span className="text-4xl font-bold tracking-tight">$0</span>
                    <span className="text-muted-foreground"> / month</span>
                  </div>

                  <ul className="space-y-3">
                    {FEATURES.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button asChild className="w-full">
                    <Link href="/register">
                      Get started free <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    No credit card required
                  </p>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal className="mx-auto mt-12 max-w-lg text-center">
              <p className="text-sm text-muted-foreground">
                Questions about future pricing?{" "}
                <Link href="/faq" className="text-primary hover:underline">
                  Read the FAQ
                </Link>{" "}
                or{" "}
                <Link href="/contact" className="text-primary hover:underline">
                  contact us
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
