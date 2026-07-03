"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "@hello-pangea/dnd";
import { Plus, Pencil, Trash2, Briefcase, GraduationCap, GripVertical } from "lucide-react";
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
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import {
  createExperience,
  deleteExperience,
  reorderExperience,
  updateExperience,
} from "@/lib/actions";
import { cn } from "@/lib/utils";
import type { ExperienceData } from "@/types";

interface ExperienceClientProps {
  initialExperience: ExperienceData[];
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const YEARS = Array.from(
  { length: new Date().getFullYear() - 1970 + 2 },
  (_, index) => String(new Date().getFullYear() + 1 - index)
);

const selectClassName =
  "flex h-10 w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm";

interface ParsedDuration {
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  isCurrent: boolean;
}

function parseDuration(duration: string): ParsedDuration {
  const currentYear = String(new Date().getFullYear());
  const [startPart = "", endPart = ""] = duration
    .split(" - ")
    .map((part) => part.trim());
  const [startMonth = "Jan", startYear = currentYear] = startPart.split(" ");
  const isCurrent = endPart.toLowerCase() === "present";
  const [endMonth = "Jan", endYear = currentYear] = isCurrent
    ? ["Jan", currentYear]
    : endPart.split(" ");

  return {
    startMonth: MONTHS.includes(startMonth as (typeof MONTHS)[number])
      ? startMonth
      : "Jan",
    startYear: startYear || currentYear,
    endMonth: MONTHS.includes(endMonth as (typeof MONTHS)[number])
      ? endMonth
      : "Jan",
    endYear: endYear || currentYear,
    isCurrent,
  };
}

function sortExperience(entries: ExperienceData[]): ExperienceData[] {
  return [...entries].sort((a, b) => a.order - b.order);
}

export default function ExperienceClient({
  initialExperience,
}: ExperienceClientProps): React.JSX.Element {
  const router = useRouter();
  const [experience, setExperience] = useState<ExperienceData[]>(
    sortExperience(initialExperience)
  );
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [editing, setEditing] = useState<ExperienceData | null>(null);
  const [isCurrentRole, setIsCurrentRole] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setExperience(sortExperience(initialExperience));
  }, [initialExperience]);

  const work = experience
    .filter((entry) => entry.type === "work")
    .sort((a, b) => a.order - b.order);
  const education = experience
    .filter((entry) => entry.type === "education")
    .sort((a, b) => a.order - b.order);

  function openCreate(): void {
    setEditing(null);
    setIsCurrentRole(false);
    setError(null);
    setDialogOpen(true);
  }

  function openEdit(entry: ExperienceData): void {
    setEditing(entry);
    setIsCurrentRole(parseDuration(entry.duration).isCurrent);
    setError(null);
    setDialogOpen(true);
  }

  function handleSubmit(formData: FormData): void {
    const startMonth = String(formData.get("startMonth") ?? "Jan");
    const startYear = String(formData.get("startYear") ?? "");
    const endMonth = String(formData.get("endMonth") ?? "Jan");
    const endYear = String(formData.get("endYear") ?? "");
    const duration = isCurrentRole
      ? `${startMonth} ${startYear} - Present`
      : `${startMonth} ${startYear} - ${endMonth} ${endYear}`;
    formData.set("duration", duration);

    startTransition(async () => {
      const result = editing
        ? await updateExperience(editing.id, formData)
        : await createExperience(formData);
      if (result.success) {
        setError(null);
        setEditing(null);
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

  function handleDragEnd(
    type: ExperienceData["type"],
    result: DropResult
  ): void {
    if (!result.destination) {
      return;
    }

    const sectionEntries =
      type === "work"
        ? experience.filter((entry) => entry.type === "work")
        : experience.filter((entry) => entry.type === "education");
    const sortedSection = sortExperience(sectionEntries);
    const reordered = Array.from(sortedSection);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);

    const otherEntries = experience.filter((entry) => entry.type !== type);
    const merged =
      type === "work"
        ? [...reordered, ...sortExperience(otherEntries)]
        : [...sortExperience(otherEntries), ...reordered];

    const nextExperience = merged.map((entry, index) => ({
      ...entry,
      order: index,
    }));
    setExperience(nextExperience);

    startTransition(async () => {
      await reorderExperience(nextExperience.map((entry) => entry.id));
      router.refresh();
    });
  }

  function renderTimeline(
    entries: ExperienceData[],
    type: ExperienceData["type"],
    emptyLabel: string
  ): React.JSX.Element {
    if (entries.length === 0) {
      return (
        <p className="text-sm text-muted-foreground">{emptyLabel}</p>
      );
    }

    return (
      <DragDropContext onDragEnd={(result) => handleDragEnd(type, result)}>
        <Droppable droppableId={type}>
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="space-y-4"
            >
              {entries.map((entry, index) => (
                <Draggable
                  key={entry.id}
                  draggableId={entry.id}
                  index={index}
                >
                  {(dragProvided, snapshot) => (
                    <div
                      ref={dragProvided.innerRef}
                      {...dragProvided.draggableProps}
                      className={cn(
                        "flex items-start gap-4 rounded-lg border border-white/10 bg-white/5 p-4",
                        snapshot.isDragging && "shadow-lg"
                      )}
                    >
                      <span
                        {...dragProvided.dragHandleProps}
                        className="cursor-grab pt-1 text-muted-foreground"
                        aria-label="Drag handle"
                      >
                        <GripVertical className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{entry.title}</p>
                          <span className="text-sm text-muted-foreground">
                            @ {entry.company}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {entry.duration}
                        </p>
                        {entry.description ? (
                          <p className="mt-1 text-sm text-muted-foreground">
                            {entry.description}
                          </p>
                        ) : null}
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEdit(entry)}
                          aria-label="Edit entry"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <ConfirmDialog
                          trigger={
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label="Delete entry"
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          }
                          title="Delete entry?"
                          description={`"${entry.title}" at ${entry.company} will be permanently removed.`}
                          confirmLabel="Delete entry"
                          destructive
                          onConfirm={async () => {
                            handleDelete(entry.id);
                          }}
                        />
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    );
  }

  const durationDefaults = editing?.duration
    ? parseDuration(editing.duration)
    : {
        startMonth: "Jan",
        startYear: String(new Date().getFullYear()),
        endMonth: "Jan",
        endYear: String(new Date().getFullYear()),
        isCurrent: false,
      };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Experience &amp; Education
          </h1>
          <p className="text-sm text-muted-foreground">
            Drag to reorder entries. Click edit to update details.
          </p>
        </div>
        <Dialog
          open={dialogOpen}
          onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) {
              setEditing(null);
              setIsCurrentRole(false);
              setError(null);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" /> Add entry
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit entry" : "New entry"}
              </DialogTitle>
            </DialogHeader>
            <form
              key={editing?.id ?? "new-entry"}
              action={handleSubmit}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <Label htmlFor="type">Type</Label>
                <select
                  id="type"
                  name="type"
                  defaultValue={editing?.type ?? "work"}
                  className={selectClassName}
                >
                  <option value="work">Work</option>
                  <option value="education">Education</option>
                </select>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="title">Title / Degree</Label>
                  <Input
                    id="title"
                    name="title"
                    defaultValue={editing?.title ?? ""}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="company">Company / School</Label>
                  <Input
                    id="company"
                    name="company"
                    defaultValue={editing?.company ?? ""}
                    required
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label>Duration</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <select
                    id="startMonth"
                    name="startMonth"
                    defaultValue={durationDefaults.startMonth}
                    className={selectClassName}
                  >
                    {MONTHS.map((month) => (
                      <option key={month} value={month}>
                        {month}
                      </option>
                    ))}
                  </select>
                  <select
                    id="startYear"
                    name="startYear"
                    defaultValue={durationDefaults.startYear}
                    className={selectClassName}
                  >
                    {YEARS.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                  <select
                    id="endMonth"
                    name="endMonth"
                    defaultValue={durationDefaults.endMonth}
                    disabled={isCurrentRole}
                    className={selectClassName}
                  >
                    {MONTHS.map((month) => (
                      <option key={month} value={month}>
                        {month}
                      </option>
                    ))}
                  </select>
                  <select
                    id="endYear"
                    name="endYear"
                    defaultValue={durationDefaults.endYear}
                    disabled={isCurrentRole}
                    className={selectClassName}
                  >
                    {YEARS.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-xs text-muted-foreground">
                  Start month/year, then end month/year
                </p>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={isCurrentRole}
                    onChange={(event) =>
                      setIsCurrentRole(event.target.checked)
                    }
                  />
                  Currently working/studying here
                </label>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={editing?.description ?? ""}
                />
              </div>
              {error ? (
                <p className="text-sm text-destructive">{error}</p>
              ) : null}
              <Button type="submit" disabled={isPending}>
                {isPending ? "Saving..." : editing ? "Save changes" : "Save entry"}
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
            {renderTimeline(work, "work", "No work experience added yet.")}
          </CardContent>
        </Card>
        <Card className="border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold tracking-tight">
              <GraduationCap className="h-4 w-4" /> Education
            </CardTitle>
          </CardHeader>
          <CardContent>
            {renderTimeline(
              education,
              "education",
              "No education added yet."
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
