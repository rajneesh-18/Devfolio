import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { Code2, Github } from "lucide-react";
import { auth, signIn } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Create your account",
};

export default async function RegisterPage(): Promise<React.JSX.Element> {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(234_56%_60%_/_0.12),_transparent_55%)]" />
      <Card className="relative w-full max-w-md border-white/10 bg-white/5 backdrop-blur">
        <CardHeader className="text-center">
          <Link
            href="/"
            className="mx-auto mb-2 flex items-center gap-2 text-[15px] font-semibold tracking-tight"
          >
            <Code2 className="h-5 w-5 text-primary" />
            Devfolio
          </Link>
          <CardTitle className="text-xl font-semibold tracking-tight">
            Create your account
          </CardTitle>
          <CardDescription>
            Sign up in seconds — your profile is created automatically.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <form
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/dashboard" });
            }}
          >
            <Button
              type="submit"
              variant="outline"
              className="w-full border-white/15 bg-transparent hover:bg-white/5"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 2.15-5.42 2.15-4.32 0-7.7-3.48-7.7-7.7s3.38-7.7 7.7-7.7c2.33 0 4.03.92 5.28 2.1l2.6-2.6C18.3.9 15.72 0 12.48 0 5.86 0 .48 5.38.48 12s5.38 12 12 12c6.92 0 11.52-4.86 11.52-11.7 0-.79-.07-1.39-.16-1.98H12.48z"
                />
              </svg>
              Sign up with Google
            </Button>
          </form>
          <form
            action={async () => {
              "use server";
              await signIn("github", { redirectTo: "/dashboard" });
            }}
          >
            <Button
              type="submit"
              variant="outline"
              className="w-full border-white/15 bg-transparent hover:bg-white/5"
            >
              <Github className="h-4 w-4" />
              Sign up with GitHub
            </Button>
          </form>

          <p className="pt-2 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary">
              Log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
