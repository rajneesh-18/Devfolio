import Link from "next/link";

export default function Footer(): React.JSX.Element {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-background">
      <div className="container flex max-w-6xl flex-col items-center justify-between gap-4 py-10 text-sm text-muted-foreground sm:flex-row">
        <span>Devfolio &copy; {year}</span>
        <span>
          Made by{" "}
          <Link
            href="https://rajneeshdojo.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground hover:underline"
          >
            Rajneesh Dojo
          </Link>
        </span>
      </div>
    </footer>
  );
}
