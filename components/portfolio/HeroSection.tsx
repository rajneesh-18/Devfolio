import Image from "next/image";
import { Github, Linkedin, Twitter, Globe, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TemplateId, UserData } from "@/types";

interface HeroSectionProps {
  user: UserData;
  variant: TemplateId;
}

const monoVariants: Partial<Record<TemplateId, boolean>> = {
  darkpro: true,
  timeline: true,
};

export default function HeroSection({
  user,
  variant,
}: HeroSectionProps): React.JSX.Element {
  const isMono = monoVariants[variant] ?? false;
  const socials = [
    { url: user.socialLinks.github, Icon: Github, label: "GitHub" },
    { url: user.socialLinks.linkedin, Icon: Linkedin, label: "LinkedIn" },
    { url: user.socialLinks.twitter, Icon: Twitter, label: "Twitter" },
    { url: user.socialLinks.website, Icon: Globe, label: "Website" },
  ].filter((item) => item.url);

  return (
    <div className="flex flex-col items-center text-center">
      {user.avatar ? (
        <Image
          src={user.avatar}
          alt={user.name}
          width={120}
          height={120}
          className="rounded-full border-4 border-[color:var(--df-accent)]/30 shadow-lg"
        />
      ) : (
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[var(--df-surface)] text-4xl font-bold text-[var(--df-accent)]">
          {user.name.charAt(0).toUpperCase()}
        </div>
      )}

      <h1
        className={cn(
          "mt-6 text-4xl font-extrabold text-[var(--df-text)] sm:text-5xl",
          isMono && "font-mono"
        )}
      >
        {user.name}
      </h1>

      {user.location ? (
        <p
          className={cn(
            "mt-2 inline-flex items-center gap-1 text-sm text-[var(--df-muted)]",
            isMono && "font-mono"
          )}
        >
          <MapPin className="h-4 w-4" /> {user.location}
        </p>
      ) : null}

      {user.bio ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-lg text-[var(--df-muted)]",
            isMono && "font-mono"
          )}
        >
          {user.bio}
        </p>
      ) : null}

      {socials.length > 0 ? (
        <div className="mt-6 flex items-center gap-5">
          {socials.map(({ url, Icon, label }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-[var(--df-muted)] transition-colors hover:text-[var(--df-accent)]"
            >
              <Icon className="h-6 w-6" />
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
