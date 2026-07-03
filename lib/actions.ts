"use server";

import { revalidatePath } from "next/cache";
import { auth, signOut } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { isValidUrl } from "@/lib/validation";
import User from "@/models/User";
import Portfolio from "@/models/Portfolio";
import Project from "@/models/Project";
import Experience from "@/models/Experience";
import ContactMessage from "@/models/ContactMessage";
import type {
  ActionResult,
  ExperienceType,
  SkillCategory,
  SkillLevel,
  TemplateId,
} from "@/types";

export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: "/" });
}

async function requireUserId(): Promise<string> {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("You must be signed in to perform this action.");
  }
  return session.user.id;
}

function toStringField(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function updateProfile(
  formData: FormData
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    const username = toStringField(formData.get("username"))
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!username) {
      return { success: false, message: "Username is required." };
    }

    const clash = await User.findOne({ username, _id: { $ne: userId } });
    if (clash) {
      return { success: false, message: "That username is already taken." };
    }

    const github = toStringField(formData.get("github"));
    const linkedin = toStringField(formData.get("linkedin"));
    const twitter = toStringField(formData.get("twitter"));
    const website = toStringField(formData.get("website"));

    if (!isValidUrl(github)) {
      return { success: false, message: "GitHub URL is not valid." };
    }
    if (!isValidUrl(linkedin)) {
      return { success: false, message: "LinkedIn URL is not valid." };
    }
    if (!isValidUrl(twitter)) {
      return { success: false, message: "Twitter URL is not valid." };
    }
    if (!isValidUrl(website)) {
      return { success: false, message: "Website URL is not valid." };
    }

    await User.findByIdAndUpdate(userId, {
      name: toStringField(formData.get("name")),
      username,
      avatar: toStringField(formData.get("avatar")),
      bio: toStringField(formData.get("bio")),
      location: toStringField(formData.get("location")),
      socialLinks: {
        github,
        linkedin,
        twitter,
        website,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/editor");
    return { success: true, message: "Profile updated." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update profile.",
    };
  }
}

export async function savePortfolio(input: {
  templateId: TemplateId;
  colorScheme: string;
  fontStyle: string;
  sections: {
    showHero: boolean;
    showProjects: boolean;
    showSkills: boolean;
    showExperience: boolean;
    showContact: boolean;
  };
}): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    await Portfolio.findOneAndUpdate(
      { userId },
      {
        userId,
        templateId: input.templateId,
        colorScheme: input.colorScheme,
        fontStyle: input.fontStyle,
        sections: input.sections,
      },
      { upsert: true, new: true }
    );

    revalidatePath("/editor");
    revalidatePath("/dashboard");
    return { success: true, message: "Portfolio saved." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to save portfolio.",
    };
  }
}

export async function togglePublish(): Promise<ActionResult<boolean>> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    const portfolio = await Portfolio.findOne({ userId });
    if (!portfolio) {
      const projectCount = await Project.countDocuments({ userId });
      if (projectCount === 0) {
        return {
          success: false,
          message: "Add at least one project before publishing.",
        };
      }

      await Portfolio.create({ userId, isPublished: true });
      revalidatePath("/dashboard");
      return { success: true, message: "Portfolio published.", data: true };
    }

    if (!portfolio.isPublished) {
      const projectCount = await Project.countDocuments({ userId });
      if (projectCount === 0) {
        return {
          success: false,
          message: "Add at least one project before publishing.",
        };
      }
    }

    portfolio.isPublished = !portfolio.isPublished;
    await portfolio.save();

    revalidatePath("/dashboard");
    revalidatePath("/editor");
    return {
      success: true,
      message: portfolio.isPublished
        ? "Portfolio published."
        : "Portfolio unpublished.",
      data: portfolio.isPublished,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to toggle publish.",
    };
  }
}

export async function createProject(
  formData: FormData
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    const title = toStringField(formData.get("title"));
    if (!title) {
      return { success: false, message: "Project title is required." };
    }

    const count = await Project.countDocuments({ userId });
    const techStack = toStringField(formData.get("techStack"))
      .split(",")
      .map((tech) => tech.trim())
      .filter(Boolean);
    const githubUrl = toStringField(formData.get("githubUrl"));
    const liveUrl = toStringField(formData.get("liveUrl"));

    if (!isValidUrl(githubUrl)) {
      return { success: false, message: "GitHub URL is not valid." };
    }
    if (!isValidUrl(liveUrl)) {
      return { success: false, message: "Live URL is not valid." };
    }

    await Project.create({
      userId,
      title,
      description: toStringField(formData.get("description")),
      thumbnail: toStringField(formData.get("thumbnail")),
      techStack,
      liveUrl,
      githubUrl,
      featured: formData.get("featured") === "on",
      order: count,
    });

    revalidatePath("/projects");
    return { success: true, message: "Project created." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to create project.",
    };
  }
}

export async function updateProject(
  projectId: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    const techStack = toStringField(formData.get("techStack"))
      .split(",")
      .map((tech) => tech.trim())
      .filter(Boolean);
    const githubUrl = toStringField(formData.get("githubUrl"));
    const liveUrl = toStringField(formData.get("liveUrl"));

    if (!isValidUrl(githubUrl)) {
      return { success: false, message: "GitHub URL is not valid." };
    }
    if (!isValidUrl(liveUrl)) {
      return { success: false, message: "Live URL is not valid." };
    }

    const result = await Project.findOneAndUpdate(
      { _id: projectId, userId },
      {
        title: toStringField(formData.get("title")),
        description: toStringField(formData.get("description")),
        thumbnail: toStringField(formData.get("thumbnail")),
        techStack,
        liveUrl,
        githubUrl,
        featured: formData.get("featured") === "on",
      }
    );

    if (!result) {
      return { success: false, message: "Project not found." };
    }

    revalidatePath("/projects");
    return { success: true, message: "Project updated." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update project.",
    };
  }
}

export async function deleteProject(
  projectId: string
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();
    await Project.deleteOne({ _id: projectId, userId });
    revalidatePath("/projects");
    return { success: true, message: "Project deleted." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to delete project.",
    };
  }
}

export async function toggleFeatured(
  projectId: string
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();
    const project = await Project.findOne({ _id: projectId, userId });
    if (!project) {
      return { success: false, message: "Project not found." };
    }
    project.featured = !project.featured;
    await project.save();
    revalidatePath("/projects");
    return { success: true, message: "Project updated." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update project.",
    };
  }
}

export async function reorderProjects(
  orderedIds: string[]
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    await Promise.all(
      orderedIds.map((id, index) =>
        Project.updateOne({ _id: id, userId }, { order: index })
      )
    );

    revalidatePath("/projects");
    return { success: true, message: "Order updated." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to reorder projects.",
    };
  }
}

export async function addSkill(formData: FormData): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    const name = toStringField(formData.get("name"));
    const category = toStringField(formData.get("category")) as SkillCategory;
    const level = toStringField(formData.get("level")) as SkillLevel;

    if (!name) {
      return { success: false, message: "Skill name is required." };
    }

    const user = await User.findById(userId);
    const order = user?.skills.length ?? 0;

    await User.findByIdAndUpdate(userId, {
      $push: { skills: { name, category, level, order } },
    });

    revalidatePath("/skills");
    return { success: true, message: "Skill added." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to add skill.",
    };
  }
}

export async function deleteSkill(name: string): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();
    await User.findByIdAndUpdate(userId, { $pull: { skills: { name } } });
    revalidatePath("/skills");
    return { success: true, message: "Skill removed." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to remove skill.",
    };
  }
}

export async function updateSkill(
  originalName: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    const name = toStringField(formData.get("name"));
    const category = toStringField(formData.get("category")) as SkillCategory;
    const level = toStringField(formData.get("level")) as SkillLevel;

    if (!name) {
      return { success: false, message: "Skill name is required." };
    }

    const user = await User.findById(userId);
    if (!user) {
      return { success: false, message: "User not found." };
    }

    const skillIndex = user.skills.findIndex(
      (skill) => skill.name === originalName
    );
    if (skillIndex === -1) {
      return { success: false, message: "Skill not found." };
    }

    if (
      name !== originalName &&
      user.skills.some((skill) => skill.name === name)
    ) {
      return {
        success: false,
        message: "A skill with that name already exists.",
      };
    }

    user.skills[skillIndex] = {
      name,
      category,
      level,
      order: user.skills[skillIndex].order ?? skillIndex,
    };
    await user.save();

    revalidatePath("/skills");
    return { success: true, message: "Skill updated." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update skill.",
    };
  }
}

export async function reorderSkills(
  orderedNames: string[]
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    const user = await User.findById(userId);
    if (!user) {
      return { success: false, message: "User not found." };
    }

    await Promise.all(
      orderedNames.map((name, index) => {
        const skill = user.skills.find((item) => item.name === name);
        if (skill) {
          skill.order = index;
        }
      })
    );

    await user.save();
    revalidatePath("/skills");
    return { success: true, message: "Order updated." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to reorder skills.",
    };
  }
}

export async function createExperience(
  formData: FormData
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    const title = toStringField(formData.get("title"));
    const company = toStringField(formData.get("company"));
    const type = toStringField(formData.get("type")) as ExperienceType;

    if (!title || !company) {
      return { success: false, message: "Title and company are required." };
    }

    const count = await Experience.countDocuments({ userId });
    await Experience.create({
      userId,
      type: type === "education" ? "education" : "work",
      title,
      company,
      duration: toStringField(formData.get("duration")),
      description: toStringField(formData.get("description")),
      order: count,
    });

    revalidatePath("/experience");
    return { success: true, message: "Entry added." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to add entry.",
    };
  }
}

export async function deleteExperience(
  experienceId: string
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();
    await Experience.deleteOne({ _id: experienceId, userId });
    revalidatePath("/experience");
    return { success: true, message: "Entry removed." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to remove entry.",
    };
  }
}

export async function updateExperience(
  experienceId: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    const title = toStringField(formData.get("title"));
    const company = toStringField(formData.get("company"));
    const type = toStringField(formData.get("type")) as ExperienceType;

    if (!title || !company) {
      return { success: false, message: "Title and company are required." };
    }

    const result = await Experience.findOneAndUpdate(
      { _id: experienceId, userId },
      {
        title,
        company,
        type: type === "education" ? "education" : "work",
        duration: toStringField(formData.get("duration")),
        description: toStringField(formData.get("description")),
      }
    );

    if (!result) {
      return { success: false, message: "Entry not found." };
    }

    revalidatePath("/experience");
    return { success: true, message: "Entry updated." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update entry.",
    };
  }
}

export async function reorderExperience(
  orderedIds: string[]
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    await connectToDatabase();

    await Promise.all(
      orderedIds.map((id, index) =>
        Experience.updateOne({ _id: id, userId }, { order: index })
      )
    );

    revalidatePath("/experience");
    return { success: true, message: "Order updated." };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to reorder experience.",
    };
  }
}

export async function submitContactMessage(
  formData: FormData
): Promise<ActionResult> {
  try {
    await connectToDatabase();

    const name = toStringField(formData.get("name"));
    if (!name) {
      return { success: false, message: "Name is required." };
    }

    const email = toStringField(formData.get("email"));
    if (!email) {
      return { success: false, message: "Email is required." };
    }

    const message = toStringField(formData.get("message"));
    if (!message) {
      return { success: false, message: "Message is required." };
    }

    await ContactMessage.create({
      name,
      email: email.toLowerCase(),
      message,
    });

    return {
      success: true,
      message: "Thanks for reaching out. We'll get back to you soon.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to send message.",
    };
  }
}
