"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Briefcase, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { createExperience, deleteExperience } from "@/lib/actions";
import type { ExperienceData } from "@/types";

interface ExperienceClientProps {
  initialExperience: ExperienceData[];
}

export default function ExperienceClient({
  initialExperience,
}: ExperienceClientProps): React.JSX.Element {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const work = initialExperience.filter((entry) => entry.type === "work");
  const education = initialExperience.filter(
    (entry) => entry.type === "education"
  );

  function handleSubmit(formData: FormData): void {
    startTransition(async () => {
      const result = await createExperience(formData);
      if (result.success) {
        setError(null);
        setDialogOpen(false);
        router.refresh();
      } else {
        setError(result.message);
      }
    });
  }

  function handleDelete(id: string): void {
    startTransition(async () => {
      await deleteExperience(id);
      router.refresh();
    });
  }

  function renderTimeline(
    entries: ExperienceData[],
    emptyLabel: string
  ): React.JSX.Element {
    if (entries.length === 0) {
      return (
        <p className="text-sm text-muted-foreground">{emptyLabel}</p>
      );
    }
    return (
      <div className="space-y-4">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="flex items-start justify-between gap-4 rounded-lg border border-white/10 bg-white/5 p-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold">{entry.title}</p>
                <span className="text-sm text-muted-foreground">
                  @ {entry.company}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{entry.duration}</p>
              {entry.description ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  {entry.description}
                </p>
              ) : null}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(entry.id)}
              aria-label="Delete entry"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Experience &amp; Education
          </h1>
          <p className="text-sm text-muted-foreground">
            Add your work history and education. They render as a timeline.
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4" /> Add entry
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New entry</DialogTitle>
            </DialogHeader>
            <form action={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="type">Type</Label>
                <select
                  id="type"
                  name="type"
                  defaultValue="work"
                  className="flex h-10 w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm"
                >
                  <option value="work">Work</option>
                  <option value="education">Education</option>
                </select>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="title">Title / Degree</Label>
                  <Input id="title" name="title" required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="company">Company / School</Label>
                  <Input id="company" name="company" required />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  name="duration"
                  placeholder="Jan 2022 - Present"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" />
              </div>
              {error ? (
                <p className="text-sm text-destructive">{error}</p>
              ) : null}
              <Button type="submit" disabled={isPending}>
                {isPending ? "Saving..." : "Save entry"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold tracking-tight">
              <Briefcase className="h-4 w-4" /> Work
            </CardTitle>
          </CardHeader>
          <CardContent>
            {renderTimeline(work, "No work experience added yet.")}
          </CardContent>
        </Card>
        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold tracking-tight">
              <GraduationCap className="h-4 w-4" /> Education
            </CardTitle>
          </CardHeader>
          <CardContent>
            {renderTimeline(education, "No education added yet.")}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
