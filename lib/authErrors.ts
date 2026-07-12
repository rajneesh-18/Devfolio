const AUTH_ERROR_MESSAGES: Record<string, string> = {
  Configuration:
    "Sign-in could not complete. Clear site cookies for localhost, restart the dev server, and try again. Also verify NEXTAUTH_SECRET and OAuth credentials in .env.local.",
  AccessDenied:
    "Sign-in was denied. If this keeps happening, the database may be unreachable.",
  Verification: "The sign-in link is invalid or has expired. Please try again.",
  OAuthSignin:
    "Could not start sign-in with that provider. Check OAuth app credentials.",
  OAuthCallback:
    "OAuth callback failed. Confirm redirect URIs match your app URL (e.g. https://your-domain.vercel.app/api/auth/callback/google).",
  OAuthAccountNotLinked:
    "That email is already linked to another sign-in method.",
  CallbackRouteError:
    "Could not complete sign-in. Check MONGODB_URI on Vercel and MongoDB Atlas network access (allow 0.0.0.0/0 for production).",
  Default:
    "Something went wrong during sign-in. Please try again.",
};

export function getAuthErrorMessage(error?: string): string | null {
  if (!error) {
    return null;
  }

  return AUTH_ERROR_MESSAGES[error] ?? AUTH_ERROR_MESSAGES.Default;
}
