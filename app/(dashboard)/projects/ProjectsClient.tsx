"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "@hello-pangea/dnd";
import {
  GripVertical,
  Pencil,
  Trash2,
  Star,
  Plus,
  Github,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  createProject,
  deleteProject,
  reorderProjects,
  toggleFeatured,
  updateProject,
} from "@/lib/actions";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { useCloudinaryUpload } from "@/hooks/useCloudinaryUpload";
import { isValidUrl } from "@/lib/validation";
import { cn } from "@/lib/utils";
import type { ProjectData } from "@/types";

interface ProjectsClientProps {
  initialProjects: ProjectData[];
}

export default function ProjectsClient({
  initialProjects,
}: ProjectsClientProps): React.JSX.Element {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectData[]>(initialProjects);
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [editing, setEditing] = useState<ProjectData | null>(null);
  const {
    url: thumbnail,
    setUrl: setThumbnail,
    uploading,
    uploadError,
    handleUpload,
  } = useCloudinaryUpload();
  const [error, setError] = useState<string | null>(null);
  const [urlErrors, setUrlErrors] = useState<{
    githubUrl?: string;
    liveUrl?: string;
  }>({});
  const [isPending, startTransition] = useTransition();

  function validateProjectUrls(formData: FormData): boolean {
    const githubUrl = String(formData.get("githubUrl") ?? "");
    const liveUrl = String(formData.get("liveUrl") ?? "");
    const nextErrors: { githubUrl?: string; liveUrl?: string } = {};

    if (!isValidUrl(githubUrl)) {
      nextErrors.githubUrl = "Enter a valid URL.";
    }
    if (!isValidUrl(liveUrl)) {
      nextErrors.liveUrl = "Enter a valid URL.";
    }

    setUrlErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleUrlBlur(
    field: "githubUrl" | "liveUrl",
    value: string
  ): void {
    setUrlErrors((prev) => ({
      ...prev,
      [field]: isValidUrl(value) ? undefined : "Enter a valid URL.",
    }));
  }

  const hasUrlErrors = Boolean(urlErrors.githubUrl || urlErrors.liveUrl);

  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

  function openCreate(): void {
    setEditing(null);
    setThumbnail("");
    setError(null);
    setUrlErrors({});
    setDialogOpen(true);
  }

  function openEdit(project: ProjectData): void {
    setEditing(project);
    setThumbnail(project.thumbnail);
    setError(null);
    setUrlErrors({});
    setDialogOpen(true);
  }

  function handleSubmit(formData: FormData): void {
    if (!validateProjectUrls(formData)) {
      return;
    }

    formData.set("thumbnail", thumbnail);
    startTransition(async () => {
      const result = editing
        ? await updateProject(editing.id, formData)
        : await createProject(formData);
      if (result.success) {
        setDialogOpen(false);
        router.refresh();
      } else {
        setError(result.message);
      }
    });
  }

  function handleDelete(id: string): void {
    startTransition(async () => {
      await deleteProject(id);
      router.refresh();
    });
  }

  function handleToggleFeatured(id: string): void {
    startTransition(async () => {
      await toggleFeatured(id);
      router.refresh();
    });
  }

  function handleDragEnd(result: DropResult): void {
    if (!result.destination) {
      return;
    }
    const reordered = Array.from(projects);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);
    setProjects(reordered);
    startTransition(async () => {
      await reorderProjects(reordered.map((project) => project.id));
      router.refresh();
    });
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground">
            Drag to reorder. Featured projects stand out on your portfolio.
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" /> Add project
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit project" : "New project"}
              </DialogTitle>
            </DialogHeader>
            <form action={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  defaultValue={editing?.title ?? ""}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={editing?.description ?? ""}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="techStack">Tech stack (comma separated)</Label>
                <Input
                  id="techStack"
                  name="techStack"
                  defaultValue={editing?.techStack.join(", ") ?? ""}
                  placeholder="Next.js, TypeScript, MongoDB"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="githubUrl">GitHub URL</Label>
                  <Input
                    id="githubUrl"
                    name="githubUrl"
                    defaultValue={editing?.githubUrl ?? ""}
                    onBlur={(event) =>
                      handleUrlBlur("githubUrl", event.target.value)
                    }
                  />
                  {urlErrors.githubUrl ? (
                    <p className="text-sm text-destructive">
                      {urlErrors.githubUrl}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="liveUrl">Live URL</Label>
                  <Input
                    id="liveUrl"
                    name="liveUrl"
                    defaultValue={editing?.liveUrl ?? ""}
                    onBlur={(event) =>
                      handleUrlBlur("liveUrl", event.target.value)
                    }
                  />
                  {urlErrors.liveUrl ? (
                    <p className="text-sm text-destructive">
                      {urlErrors.liveUrl}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="thumbnailFile">Thumbnail</Label>
                <div className="flex items-center gap-3">
                  <div className="relative h-16 w-24 overflow-hidden rounded-md border bg-muted">
                    {thumbnail ? (
                      <Image
                        src={thumbnail}
                        alt="Thumbnail preview"
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-xs text-muted-foreground">
                        None
                      </span>
                    )}
                  </div>
                  <Input
                    id="thumbnailFile"
                    type="file"
                    accept="image/*"
                    onChange={handleUpload}
                    disabled={uploading}
                    className="max-w-[220px]"
                  />
                  {uploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : null}
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="featured"
                  defaultChecked={editing?.featured ?? false}
                  className="h-4 w-4 rounded border-white/20"
                />
                Mark as featured
              </label>

              {error || uploadError ? (
                <p className="text-sm text-destructive">
                  {error ?? uploadError}
                </p>
              ) : null}

              <Button type="submit" disabled={isPending || uploading || hasUrlErrors}>
                {isPending ? "Saving..." : "Save project"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-white/15 bg-white/5 p-12 text-center text-muted-foreground">
          No projects yet. Add your first project to get started.
        </div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="projects">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="space-y-3"
              >
                {projects.map((project, index) => (
                  <Draggable
                    key={project.id}
                    draggableId={project.id}
                    index={index}
                  >
                    {(dragProvided, snapshot) => (
                      <div
                        ref={dragProvided.innerRef}
                        {...dragProvided.draggableProps}
                        className={cn(
                          "flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/20",
                          snapshot.isDragging && "shadow-lg"
                        )}
                      >
                        <span
                          {...dragProvided.dragHandleProps}
                          className="cursor-grab text-muted-foreground"
                          aria-label="Drag handle"
                        >
                          <GripVertical className="h-5 w-5" />
                        </span>

                        <div className="relative hidden h-14 w-20 shrink-0 overflow-hidden rounded-md border bg-muted sm:block">
                          {project.thumbnail ? (
                            <Image
                              src={project.thumbnail}
                              alt={project.title}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          ) : (
                            <span className="flex h-full items-center justify-center text-lg font-bold text-muted-foreground/40">
                              {project.title.charAt(0)}
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="truncate font-semibold">
                              {project.title}
                            </p>
                            {project.featured ? (
                              <Badge variant="secondary" className="gap-1">
                                <Star className="h-3 w-3" /> Featured
                              </Badge>
                            ) : null}
                          </div>
                          <p className="truncate text-sm text-muted-foreground">
                            {project.description || "No description"}
                          </p>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded bg-white/5 px-1.5 py-0.5 text-xs text-muted-foreground"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 text-muted-foreground hover:text-foreground"
                              aria-label="GitHub"
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          ) : null}
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 text-muted-foreground hover:text-foreground"
                              aria-label="Live URL"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          ) : null}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleFeatured(project.id)}
                            aria-label="Toggle featured"
                          >
                            <Star
                              className={cn(
                                "h-4 w-4",
                                project.featured &&
                                  "fill-yellow-400 text-yellow-400"
                              )}
                            />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(project)}
                            aria-label="Edit"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <ConfirmDialog
                            trigger={
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Delete"
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            }
                            title="Delete project?"
                            description={`"${project.title}" will be permanently removed from your portfolio.`}
                            confirmLabel="Delete project"
                            destructive
                            onConfirm={async () => {
                              handleDelete(project.id);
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
      )}
    </div>
  );
}
