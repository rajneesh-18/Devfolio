"use client";

import { useMemo, useState, useTransition } from "react";
import { Save, Eye } from "lucide-react";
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
  const [message, setMessage] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();
  const [isSavingProfile, startProfileSave] = useTransition();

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
    startProfileSave(async () => {
      const result = await updateProfile(formData);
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
                    onChange={(event) =>
                      setProfile((prev) => ({
                        ...prev,
                        username: event.target.value,
                      }))
                    }
                    required
                  />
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
                  />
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
                  />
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
                  />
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
                  />
                </div>
              </div>

              <Button type="submit" disabled={isSavingProfile}>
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
            <TemplateSelector value={templateId} onChange={setTemplateId} />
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              <div className="space-y-1.5">
                <Label htmlFor="colorScheme">Color scheme</Label>
                <select
                  id="colorScheme"
                  value={colorScheme}
                  onChange={(event) => setColorScheme(event.target.value)}
                  className="flex h-10 w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm"
                >
                  <option value="default">Default</option>
                  <option value="ocean">Ocean</option>
                  <option value="sunset">Sunset</option>
                </select>
              </div>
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
