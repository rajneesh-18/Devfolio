const GOOGLE_CALLBACK_URI =
  "http://localhost:3000/api/auth/callback/google";

function maskClientId(clientId: string | undefined): string | null {
  if (!clientId) {
    return null;
  }
  if (clientId.length <= 20) {
    return clientId;
  }
  return `${clientId.slice(0, 12)}...${clientId.slice(-20)}`;
}

interface OAuthSetupHintProps {
  show: boolean;
}

export default function OAuthSetupHint({
  show,
}: OAuthSetupHintProps): React.JSX.Element | null {
  if (process.env.NODE_ENV === "production" || !show) {
    return null;
  }

  const clientIdHint = maskClientId(process.env.GOOGLE_CLIENT_ID);

  return (
    <div className="rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-muted-foreground">
      <p className="font-medium text-foreground">Google OAuth setup (local dev)</p>
      <p className="mt-1">
        In Google Cloud Console → Credentials → your Web client
        {clientIdHint ? ` (${clientIdHint})` : ""}, add this{" "}
        <strong>Authorized redirect URI</strong>:
      </p>
      <code className="mt-1 block break-all rounded bg-black/20 px-2 py-1 text-[11px] text-foreground">
        {GOOGLE_CALLBACK_URI}
      </code>
      <p className="mt-1">
        Also add JavaScript origin:{" "}
        <code className="text-foreground">http://localhost:3000</code>
      </p>
    </div>
  );
}
