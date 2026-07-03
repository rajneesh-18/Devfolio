import { redirect } from "next/navigation";
import type { Metadata } from "next";
import {
  getCurrentUser,
  ensurePortfolio,
  getUserProjects,
  getUserExperience,
} from "@/lib/data";
import EditorClient from "@/components/editor/EditorClient";

export const metadata: Metadata = {
  title: "Editor",
};

export default async function EditorPage(): Promise<React.JSX.Element> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const portfolio = await ensurePortfolio(user.id);
  const [projects, experience] = await Promise.all([
    getUserProjects(user.id),
    getUserExperience(user.id),
  ]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Portfolio editor</h1>
        <p className="text-sm text-muted-foreground">
          Edit your details on the left and see changes live on the right.
        </p>
      </div>
      <EditorClient
        user={user}
        portfolio={portfolio}
        projects={projects}
        experience={experience}
      />
    </div>
  );
}
