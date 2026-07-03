import Link from "next/link";
import Image from "next/image";
import { Code2 } from "lucide-react";
import { auth } from "@/lib/auth";
import { signOutAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import MobileMenu from "@/components/shared/MobileMenu";

export const MARKETING_LINKS = [
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export default async function Navbar(): Promise<React.JSX.Element> {
  const session = await auth();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-background/80 backdrop-blur">
      <div className="container relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-[15px] font-semibold tracking-tight"
        >
          <Code2 className="h-5 w-5 text-primary" />
          <span>Devfolio</span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex">
          {MARKETING_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <nav className="hidden items-center gap-2 sm:gap-4 md:flex">
            {session?.user ? (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
                {session.user.username ? (
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/${session.user.username}`}>My Portfolio</Link>
                  </Button>
                ) : null}
                {session.user.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name ?? "User avatar"}
                    width={32}
                    height={32}
                    className="hidden rounded-full sm:block"
                  />
                ) : null}
                <form action={signOutAction}>
                  <Button
                    variant="outline"
                    size="sm"
                    type="submit"
                    className="border-white/15 bg-transparent hover:bg-white/5"
                  >
                    Sign out
                  </Button>
                </form>
              </>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/login">Log in</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/register">Get started</Link>
                </Button>
              </>
            )}
          </nav>

          <MobileMenu
            marketingLinks={MARKETING_LINKS}
            user={session?.user}
            signOutAction={signOutAction}
          />
        </div>
      </div>
    </header>
  );
}
