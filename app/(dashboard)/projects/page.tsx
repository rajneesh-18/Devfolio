import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser, getUserProjects } from "@/lib/data";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function ProjectsPage(): Promise<React.JSX.Element> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const projects = await getUserProjects(user.id);

  return <ProjectsClient initialProjects={projects} />;
}
