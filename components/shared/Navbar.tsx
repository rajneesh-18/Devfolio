import Link from "next/link";
import Image from "next/image";
import { Code2 } from "lucide-react";
import { auth, signOut } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export default async function Navbar(): Promise<React.JSX.Element> {
  const session = await auth();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-[15px] font-semibold tracking-tight"
        >
          <Code2 className="h-5 w-5 text-primary" />
          <span>Devfolio</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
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
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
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
      </div>
    </header>
  );
}
