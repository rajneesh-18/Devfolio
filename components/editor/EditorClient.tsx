"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { Check, Eye, Loader2, Save, X } from "lucide-react";
import TemplateSelector from "@/components/editor/TemplateSelector";
import SectionEditor from "@/components/editor/SectionEditor";
import LivePreview from "@/components/editor/LivePreview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { savePortfolio, updateProfile } from "@/lib/actions";
import { useCloudinaryUpload } from "@/hooks/useCloudinaryUpload";
import { isValidUrl } from "@/lib/validation";
import type {
  ExperienceData,
  PortfolioData,
  PortfolioSections,
  ProjectData,
  TemplateId,
  UserData,
} from "@/types";

interface EditorClientProps {
  user: UserData;
  portfolio: PortfolioData;
  projects: ProjectData[];
  experience: ExperienceData[];
}

export default function EditorClient({
  user,
  portfolio,
  projects,
  experience,
}: EditorClientProps): React.JSX.Element {
  const [templateId, setTemplateId] = useState<TemplateId>(
    portfolio.templateId
  );
  const [sections, setSections] = useState<PortfolioSections>(
    portfolio.sections
  );
  const [colorScheme, setColorScheme] = useState<string>(portfolio.colorScheme);
  const [fontStyle, setFontStyle] = useState<string>(portfolio.fontStyle);

  const [profile, setProfile] = useState<UserData>(user);
  const {
    url: avatar,
    setUrl: setAvatar,
    uploading: avatarUploading,
    uploadError: avatarUploadError,
    handleUpload: handleAvatarUpload,
  } = useCloudinaryUpload(user.avatar);
  const [message, setMessage] = useState<string | null>(null);
  const [usernameStatus, setUsernameStatus] = useState<
    "idle" | "checking" | "available" | "taken"
  >("idle");
  const [urlErrors, setUrlErrors] = useState<{
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
  }>({});
  const usernameDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const [isSaving, startSaving] = useTransition();
  const [isSavingProfile, startProfileSave] = useTransition();

  useEffect(() => {
    setProfile((prev) => ({ ...prev, avatar }));
  }, [avatar]);

  useEffect(() => {
    return () => {
      if (usernameDebounceRef.current) {
        clearTimeout(usernameDebounceRef.current);
      }
    };
  }, []);

  function handleSocialUrlBlur(
    field: "github" | "linkedin" | "twitter" | "website",
    value: string
  ): void {
    setUrlErrors((prev) => ({
      ...prev,
      [field]: isValidUrl(value) ? undefined : "Enter a valid URL.",
    }));
  }

  function validateProfileUrls(formData: FormData): boolean {
    const fields = ["github", "linkedin", "twitter", "website"] as const;
    const nextErrors: {
      github?: string;
      linkedin?: string;
      twitter?: string;
      website?: string;
    } = {};

    for (const field of fields) {
      const value = String(formData.get(field) ?? "");
      if (!isValidUrl(value)) {
        nextErrors[field] = "Enter a valid URL.";
      }
    }

    setUrlErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  const hasUrlErrors = Boolean(
    urlErrors.github ||
      urlErrors.linkedin ||
      urlErrors.twitter ||
      urlErrors.website
  );

  function scheduleUsernameCheck(value: string): void {
    if (usernameDebounceRef.current) {
      clearTimeout(usernameDebounceRef.current);
    }

    if (!value.trim()) {
      setUsernameStatus("idle");
      return;
    }

    setUsernameStatus("checking");
    usernameDebounceRef.current = setTimeout(() => {
      void fetch(
        `/api/user/check-username?username=${encodeURIComponent(value)}`
      )
        .then((response) => response.json())
        .then((data: { available?: boolean }) => {
          if (typeof data.available === "boolean") {
            setUsernameStatus(data.available ? "available" : "taken");
          } else {
            setUsernameStatus("idle");
          }
        })
        .catch(() => {
          setUsernameStatus("idle");
        });
    }, 300);
  }

  const previewData = useMemo(
    () => ({
      user: profile,
      portfolio: {
        ...portfolio,
        templateId,
        sections,
        colorScheme,
        fontStyle,
      },
      projects,
      experience,
    }),
    [
      profile,
      portfolio,
      templateId,
      sections,
      colorScheme,
      fontStyle,
      projects,
      experience,
    ]
  );

  function toggleSection(key: keyof PortfolioSections): void {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleSaveDesign(): void {
    startSaving(async () => {
      const result = await savePortfolio({
        templateId,
        colorScheme,
        fontStyle,
        sections,
      });
      setMessage(result.message);
    });
  }

  function handleProfileSubmit(formData: FormData): void {
    if (!validateProfileUrls(formData)) {
      return;
    }

    formData.set("avatar", avatar);
    startProfileSave(async () => {
      const result = await updateProfile(formData);
      if (result.success) {
        setProfile((prev) => ({ ...prev, avatar }));
      }
      setMessage(result.message);
    });
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="text-base font-semibold tracking-tight">
              Profile
            </CardTitle>
            <CardDescription>
              This information appears at the top of your portfolio.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={handleProfileSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="avatarFile">Avatar</Label>
                <div className="flex items-center gap-3">
                  <div className="relative h-16 w-16 overflow-hidden rounded-full border bg-muted">
                    {avatar ? (
                      <Image
                        src={avatar}
                        alt="Avatar preview"
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-xs text-muted-foreground">
                        None
                      </span>
                    )}
                  </div>
                  <Input
                    id="avatarFile"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    disabled={avatarUploading}
                    className="max-w-[220px]"
                  />
                  {avatarUploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : null}
                </div>
                {avatarUploadError ? (
                  <p className="text-sm text-destructive">{avatarUploadError}</p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    defaultValue={profile.name}
                    onChange={(event) =>
                      setProfile((prev) => ({
                        ...prev,
                        name: event.target.value,
                      }))
                    }
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    name="username"
                    defaultValue={profile.username}
                    onChange={(event) => {
                      const value = event.target.value;
                      setProfile((prev) => ({
                        ...prev,
                        username: value,
                      }));
                      scheduleUsernameCheck(value);
                    }}
                    required
                  />
                  {usernameStatus === "checking" ? (
                    <p className="text-sm text-muted-foreground">Checking...</p>
                  ) : null}
                  {usernameStatus === "available" ? (
                    <p className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Check className="h-3.5 w-3.5" />
                      available
                    </p>
                  ) : null}
                  {usernameStatus === "taken" ? (
                    <p className="flex items-center gap-1 text-sm text-destructive">
                      <X className="h-3.5 w-3.5" />
                      already taken
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  defaultValue={profile.bio}
                  onChange={(event) =>
                    setProfile((prev) => ({
                      ...prev,
                      bio: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  name="location"
                  defaultValue={profile.location}
                  onChange={(event) =>
                    setProfile((prev) => ({
                      ...prev,
                      location: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="github">GitHub URL</Label>
                  <Input
                    id="github"
                    name="github"
                    defaultValue={profile.socialLinks.github}
                    onChange={(event) =>
                      setProfile((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          github: event.target.value,
                        },
                      }))
                    }
                    onBlur={(event) =>
                      handleSocialUrlBlur("github", event.target.value)
                    }
                  />
                  {urlErrors.github ? (
                    <p className="text-sm text-destructive">{urlErrors.github}</p>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="linkedin">LinkedIn URL</Label>
                  <Input
                    id="linkedin"
                    name="linkedin"
                    defaultValue={profile.socialLinks.linkedin}
                    onChange={(event) =>
                      setProfile((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          linkedin: event.target.value,
                        },
                      }))
                    }
                    onBlur={(event) =>
                      handleSocialUrlBlur("linkedin", event.target.value)
                    }
                  />
                  {urlErrors.linkedin ? (
                    <p className="text-sm text-destructive">
                      {urlErrors.linkedin}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="twitter">Twitter URL</Label>
                  <Input
                    id="twitter"
                    name="twitter"
                    defaultValue={profile.socialLinks.twitter}
                    onChange={(event) =>
                      setProfile((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          twitter: event.target.value,
                        },
                      }))
                    }
                    onBlur={(event) =>
                      handleSocialUrlBlur("twitter", event.target.value)
                    }
                  />
                  {urlErrors.twitter ? (
                    <p className="text-sm text-destructive">
                      {urlErrors.twitter}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="website">Website URL</Label>
                  <Input
                    id="website"
                    name="website"
                    defaultValue={profile.socialLinks.website}
                    onChange={(event) =>
                      setProfile((prev) => ({
                        ...prev,
                        socialLinks: {
                          ...prev.socialLinks,
                          website: event.target.value,
                        },
                      }))
                    }
                    onBlur={(event) =>
                      handleSocialUrlBlur("website", event.target.value)
                    }
                  />
                  {urlErrors.website ? (
                    <p className="text-sm text-destructive">
                      {urlErrors.website}
                    </p>
                  ) : null}
                </div>
              </div>

              <Button type="submit" disabled={isSavingProfile || hasUrlErrors}>
                {isSavingProfile ? "Saving..." : "Save profile"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="text-base font-semibold tracking-tight">
              Template
            </CardTitle>
            <CardDescription>Pick a look for your portfolio.</CardDescription>
          </CardHeader>
          <CardContent>
            <TemplateSelector
              templateId={templateId}
              colorScheme={colorScheme}
              onTemplateChange={setTemplateId}
              onColorSchemeChange={setColorScheme}
            />
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="text-base font-semibold tracking-tight">
              Sections
            </CardTitle>
            <CardDescription>
              Toggle which sections appear on your public page.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <SectionEditor sections={sections} onToggle={toggleSection} />

            <div className="space-y-1.5">
              <Label htmlFor="fontStyle">Font style</Label>
                <select
                  id="fontStyle"
                  value={fontStyle}
                  onChange={(event) => setFontStyle(event.target.value)}
                  className="flex h-10 w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm"
                >
                  <option value="sans">Sans</option>
                  <option value="serif">Serif</option>
                  <option value="mono">Mono</option>
                </select>
              </div>

            <div className="flex items-center gap-3">
              <Button onClick={handleSaveDesign} disabled={isSaving}>
                <Save className="h-4 w-4" />
                {isSaving ? "Saving..." : "Save design"}
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/15 bg-transparent hover:bg-white/5"
              >
                <a
                  href={`/${profile.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Eye className="h-4 w-4" /> View live
                </a>
              </Button>
            </div>

            {message ? (
              <p className="text-sm text-muted-foreground">{message}</p>
            ) : null}
          </CardContent>
        </Card>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-2 text-sm font-medium text-muted-foreground">
          Live preview
        </p>
        <LivePreview data={previewData} />
      </div>
    </div>
  );
}
