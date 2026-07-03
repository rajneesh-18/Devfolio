"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Globe, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { togglePublish } from "@/lib/actions";
import { fireConfetti } from "@/lib/confetti";

interface PublishToggleProps {
  isPublished: boolean;
}

export default function PublishToggle({
  isPublished,
}: PublishToggleProps): React.JSX.Element {
  const router = useRouter();
  const [published, setPublished] = useState<boolean>(isPublished);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setPublished(isPublished);
  }, [isPublished]);

  function handleToggle(): void {
    setError(null);
    startTransition(async () => {
      const result = await togglePublish();
      if (result.success && typeof result.data === "boolean") {
        setPublished(result.data);
        if (result.data) {
          fireConfetti();
        }
        router.refresh();
      } else {
        setError(result.message);
      }
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            published
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-white/5 text-muted-foreground"
          }`}
        >
          {published ? (
            <Globe className="h-5 w-5" />
          ) : (
            <EyeOff className="h-5 w-5" />
          )}
        </span>
        <div className="flex-1">
          <p className="font-medium tracking-tight">
            {published ? "Portfolio is live" : "Portfolio is unpublished"}
          </p>
          <p className="text-sm text-muted-foreground">
            {published
              ? "Anyone with your link can view your portfolio."
              : "Visitors will see a 404 until you publish."}
          </p>
        </div>
        <Button
          variant={published ? "outline" : "default"}
          onClick={handleToggle}
          disabled={isPending}
          className={
            published
              ? "border-white/15 bg-transparent hover:bg-white/5"
              : undefined
          }
        >
          {isPending ? "..." : published ? "Unpublish" : "Publish"}
        </Button>
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
