import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { Code2 } from "lucide-react";
import { auth } from "@/lib/auth";
import { getAuthErrorMessage } from "@/lib/authErrors";
import OAuthSignInButtons from "@/components/auth/OAuthSignInButtons";
import OAuthSetupHint from "@/components/auth/OAuthSetupHint";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Log in",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string; callbackUrl?: string };
}): Promise<React.JSX.Element> {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  const authError = getAuthErrorMessage(searchParams.error);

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
            Welcome back
          </CardTitle>
          <CardDescription>
            Log in to manage and publish your portfolio.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {authError ? (
            <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {authError}
            </p>
          ) : null}
          <OAuthSetupHint show={Boolean(searchParams.error)} />
          <OAuthSignInButtons callbackUrl="/dashboard" />

          <p className="pt-2 text-center text-sm text-muted-foreground">
            New to Devfolio?{" "}
            <Link href="/register" className="font-medium text-primary">
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
