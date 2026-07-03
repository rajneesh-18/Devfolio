"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "@hello-pangea/dnd";
import { GripVertical, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { addSkill, deleteSkill, reorderSkills, updateSkill } from "@/lib/actions";
import { cn } from "@/lib/utils";
import type { Skill, SkillCategory } from "@/types";

interface SkillsClientProps {
  initialSkills: Skill[];
}

const CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Tools"];

function sortSkills(skills: Skill[]): Skill[] {
  return [...skills].sort((a, b) => a.order - b.order);
}

export default function SkillsClient({
  initialSkills,
}: SkillsClientProps): React.JSX.Element {
  const router = useRouter();
  const [skills, setSkills] = useState<Skill[]>(sortSkills(initialSkills));
  const [editing, setEditing] = useState<Skill | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setSkills(sortSkills(initialSkills));
  }, [initialSkills]);

  function openCreate(): void {
    setEditing(null);
    setError(null);
  }

  function openEdit(skill: Skill): void {
    setEditing(skill);
    setError(null);
  }

  function handleSubmit(formData: FormData): void {
    startTransition(async () => {
      const result = editing
        ? await updateSkill(editing.name, formData)
        : await addSkill(formData);
      if (result.success) {
        setError(null);
        setEditing(null);
        router.refresh();
      } else {
        setError(result.message);
      }
    });
  }

  function handleDelete(name: string): void {
    startTransition(async () => {
      await deleteSkill(name);
      if (editing?.name === name) {
        setEditing(null);
      }
      router.refresh();
    });
  }

  function handleDragEnd(
    category: SkillCategory,
    result: DropResult
  ): void {
    if (!result.destination) {
      return;
    }

    const categorySkills = skills
      .filter((skill) => skill.category === category)
      .sort((a, b) => a.order - b.order);
    const reorderedCategory = Array.from(categorySkills);
    const [moved] = reorderedCategory.splice(result.source.index, 1);
    reorderedCategory.splice(result.destination.index, 0, moved);

    const rebuilt: Skill[] = [];
    for (const cat of CATEGORIES) {
      if (cat === category) {
        rebuilt.push(...reorderedCategory);
      } else {
        rebuilt.push(
          ...skills.filter((skill) => skill.category === cat).sort(
            (a, b) => a.order - b.order
          )
        );
      }
    }

    const nextSkills = rebuilt.map((skill, index) => ({
      ...skill,
      order: index,
    }));
    setSkills(nextSkills);

    startTransition(async () => {
      await reorderSkills(nextSkills.map((skill) => skill.name));
      router.refresh();
    });
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Skills</h1>
        <p className="text-sm text-muted-foreground">
          Drag to reorder within each category. Click a skill to edit.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="border-white/10 bg-white/5 lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base font-semibold tracking-tight">
              {editing ? "Edit skill" : "Add a skill"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              key={editing?.name ?? "new-skill"}
              action={handleSubmit}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <Label htmlFor="name">Skill name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="React"
                  defaultValue={editing?.name ?? ""}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  name="category"
                  defaultValue={editing?.category ?? "Frontend"}
                  className="flex h-10 w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="level">Proficiency</Label>
                <select
                  id="level"
                  name="level"
                  defaultValue={editing?.level ?? "Intermediate"}
                  className="flex h-10 w-full rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>
              {error ? (
                <p className="text-sm text-destructive">{error}</p>
              ) : null}
              <div className="flex gap-2">
                <Button type="submit" disabled={isPending}>
                  <Plus className="h-4 w-4" />
                  {isPending
                    ? "Saving..."
                    : editing
                      ? "Save changes"
                      : "Add skill"}
                </Button>
                {editing ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="border-white/15 bg-transparent hover:bg-white/5"
                    onClick={openCreate}
                  >
                    Cancel
                  </Button>
                ) : null}
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          {CATEGORIES.map((category) => {
            const categorySkills = skills
              .filter((skill) => skill.category === category)
              .sort((a, b) => a.order - b.order);

            return (
              <Card key={category} className="border-white/10 bg-white/5">
                <CardHeader>
                  <CardTitle className="text-base font-semibold tracking-tight">
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {categorySkills.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No {category.toLowerCase()} skills yet.
                    </p>
                  ) : (
                    <DragDropContext
                      onDragEnd={(result) => handleDragEnd(category, result)}
                    >
                      <Droppable droppableId={category} direction="horizontal">
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                            className="flex flex-wrap gap-2"
                          >
                            {categorySkills.map((skill, index) => (
                              <Draggable
                                key={skill.name}
                                draggableId={skill.name}
                                index={index}
                              >
                                {(dragProvided, snapshot) => (
                                  <div
                                    ref={dragProvided.innerRef}
                                    {...dragProvided.draggableProps}
                                    className={cn(
                                      snapshot.isDragging && "opacity-90"
                                    )}
                                  >
                                    <Badge
                                      variant="secondary"
                                      className="gap-1 py-1.5 pl-1.5 pr-1.5 text-sm"
                                    >
                                      <span
                                        {...dragProvided.dragHandleProps}
                                        className="cursor-grab text-muted-foreground"
                                        aria-label="Drag handle"
                                      >
                                        <GripVertical className="h-3.5 w-3.5" />
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => openEdit(skill)}
                                        className="flex items-center gap-2 text-left hover:opacity-80"
                                      >
                                        <span>{skill.name}</span>
                                        <span className="text-xs text-muted-foreground">
                                          {skill.level}
                                        </span>
                                      </button>
                                      <ConfirmDialog
                                        trigger={
                                          <button
                                            type="button"
                                            aria-label={`Remove ${skill.name}`}
                                            className="rounded-full p-0.5 hover:bg-background"
                                          >
                                            <Trash2 className="h-3.5 w-3.5" />
                                          </button>
                                        }
                                        title="Remove skill?"
                                        description={`"${skill.name}" will be removed from your skills list.`}
                                        confirmLabel="Remove skill"
                                        destructive
                                        onConfirm={async () => {
                                          handleDelete(skill.name);
                                        }}
                                      />
                                    </Badge>
                                  </div>
                                )}
                              </Draggable>
                            ))}
                            {provided.placeholder}
                          </div>
                        )}
                      </Droppable>
                    </DragDropContext>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
