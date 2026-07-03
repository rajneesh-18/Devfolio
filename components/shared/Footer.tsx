import Link from "next/link";
import { Code2 } from "lucide-react";

export default function Footer(): React.JSX.Element {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-background">
      <div className="container flex max-w-6xl flex-col items-center justify-between gap-4 py-10 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Code2 className="h-4 w-4 text-primary" />
          <span>Devfolio &copy; {year}</span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <Link href="/login" className="transition-colors hover:text-foreground">
            Log in
          </Link>
          <Link
            href="/register"
            className="transition-colors hover:text-foreground"
          >
            Sign up
          </Link>
        </nav>
      </div>
    </footer>
  );
}
