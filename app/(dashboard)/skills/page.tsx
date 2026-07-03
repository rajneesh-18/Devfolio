import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/data";
import SkillsClient from "./SkillsClient";

export const metadata: Metadata = {
  title: "Skills",
};

export default async function SkillsPage(): Promise<React.JSX.Element> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return <SkillsClient initialSkills={user.skills} />;
}
