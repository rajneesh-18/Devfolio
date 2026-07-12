"use client";

import { signIn } from "next-auth/react";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OAuthSignInButtonsProps {
  callbackUrl?: string;
  googleLabel?: string;
  githubLabel?: string;
}

export default function OAuthSignInButtons({
  callbackUrl = "/dashboard",
  googleLabel = "Continue with Google",
  githubLabel = "Continue with GitHub",
}: OAuthSignInButtonsProps): React.JSX.Element {
  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="w-full border-white/15 bg-transparent hover:bg-white/5"
        onClick={() => {
          void signIn("google", { callbackUrl });
        }}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 2.15-5.42 2.15-4.32 0-7.7-3.48-7.7-7.7s3.38-7.7 7.7-7.7c2.33 0 4.03.92 5.28 2.1l2.6-2.6C18.3.9 15.72 0 12.48 0 5.86 0 .48 5.38.48 12s5.38 12 12 12c6.92 0 11.52-4.86 11.52-11.7 0-.79-.07-1.39-.16-1.98H12.48z"
          />
        </svg>
        {googleLabel}
      </Button>
      <Button
        type="button"
        variant="outline"
        className="w-full border-white/15 bg-transparent hover:bg-white/5"
        onClick={() => {
          void signIn("github", { callbackUrl });
        }}
      >
        <Github className="h-4 w-4" />
        {githubLabel}
      </Button>
    </>
  );
}
