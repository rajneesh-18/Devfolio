import Image from "next/image";
import { Github, Linkedin, Twitter, Globe, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TemplateId, UserData } from "@/types";

interface HeroSectionProps {
  user: UserData;
  variant: TemplateId;
}

const themes: Record<
  TemplateId,
  { name: string; bio: string; meta: string; icon: string }
> = {
  minimal: {
    name: "text-foreground",
    bio: "text-muted-foreground",
    meta: "text-muted-foreground",
    icon: "text-muted-foreground hover:text-foreground",
  },
  darkpro: {
    name: "text-white",
    bio: "text-gray-400",
    meta: "text-emerald-400",
    icon: "text-gray-400 hover:text-emerald-400",
  },
  gradient: {
    name: "text-white",
    bio: "text-white/90",
    meta: "text-white/80",
    icon: "text-white/80 hover:text-white",
  },
};

export default function HeroSection({
  user,
  variant,
}: HeroSectionProps): React.JSX.Element {
  const theme = themes[variant];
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
          className="rounded-full border-4 border-white/20 shadow-lg"
        />
      ) : (
        <div
          className={cn(
            "flex h-28 w-28 items-center justify-center rounded-full text-4xl font-bold",
            variant === "minimal"
              ? "bg-muted text-foreground"
              : "bg-white/20 text-white"
          )}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>
      )}

      <h1 className={cn("mt-6 text-4xl font-extrabold sm:text-5xl", theme.name)}>
        {user.name}
      </h1>

      {user.location ? (
        <p className={cn("mt-2 inline-flex items-center gap-1 text-sm", theme.meta)}>
          <MapPin className="h-4 w-4" /> {user.location}
        </p>
      ) : null}

      {user.bio ? (
        <p className={cn("mt-4 max-w-2xl text-lg", theme.bio)}>{user.bio}</p>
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
              className={cn("transition-colors", theme.icon)}
            >
              <Icon className="h-6 w-6" />
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
