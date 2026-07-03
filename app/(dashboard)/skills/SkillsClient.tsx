"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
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
import { addSkill, deleteSkill } from "@/lib/actions";
import type { Skill, SkillCategory } from "@/types";

interface SkillsClientProps {
  initialSkills: Skill[];
}

const CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Tools"];

export default function SkillsClient({
  initialSkills,
}: SkillsClientProps): React.JSX.Element {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData): void {
    startTransition(async () => {
      const result = await addSkill(formData);
      if (result.success) {
        setError(null);
        router.refresh();
      } else {
        setError(result.message);
      }
    });
  }

  function handleDelete(name: string): void {
    startTransition(async () => {
      await deleteSkill(name);
      router.refresh();
    });
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Skills</h1>
        <p className="text-sm text-muted-foreground">
          Group your skills by category and set your proficiency level.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="border-white/10 bg-white/5 lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base font-semibold tracking-tight">
              Add a skill
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form action={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Skill name</Label>
                <Input id="name" name="name" placeholder="React" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  name="category"
                  defaultValue="Frontend"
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
                  defaultValue="Intermediate"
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
              <Button type="submit" disabled={isPending}>
                <Plus className="h-4 w-4" />
                {isPending ? "Adding..." : "Add skill"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          {CATEGORIES.map((category) => {
            const skills = initialSkills.filter(
              (skill) => skill.category === category
            );
            return (
              <Card key={category} className="border-white/10 bg-white/5">
                <CardHeader>
                  <CardTitle className="text-base font-semibold tracking-tight">
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {skills.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      No {category.toLowerCase()} skills yet.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <Badge
                          key={skill.name}
                          variant="secondary"
                          className="gap-2 py-1.5 pl-3 pr-1.5 text-sm"
                        >
                          <span>{skill.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {skill.level}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDelete(skill.name)}
                            aria-label={`Remove ${skill.name}`}
                            className="rounded-full p-0.5 hover:bg-background"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </Badge>
                      ))}
                    </div>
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
