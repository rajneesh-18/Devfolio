import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser, getUserExperience } from "@/lib/data";
import ExperienceClient from "./ExperienceClient";

export const metadata: Metadata = {
  title: "Experience",
};

export default async function ExperiencePage(): Promise<React.JSX.Element> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const experience = await getUserExperience(user.id);

  return <ExperienceClient initialExperience={experience} />;
}
