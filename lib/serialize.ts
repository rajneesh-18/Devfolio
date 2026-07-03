import type { IUser } from "@/models/User";
import type { IPortfolio } from "@/models/Portfolio";
import type { IProject } from "@/models/Project";
import type { IExperience } from "@/models/Experience";
import type { IAnalytics } from "@/models/Analytics";
import type {
  AnalyticsData,
  ExperienceData,
  PortfolioData,
  ProjectData,
  UserData,
} from "@/types";

export function serializeUser(user: IUser): UserData {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    username: user.username,
    bio: user.bio,
    location: user.location,
    socialLinks: {
      github: user.socialLinks?.github ?? "",
      linkedin: user.socialLinks?.linkedin ?? "",
      twitter: user.socialLinks?.twitter ?? "",
      website: user.socialLinks?.website ?? "",
    },
    skills: (user.skills ?? []).map((skill, index) => ({
      name: skill.name,
      category: skill.category,
      level: skill.level,
      order: skill.order ?? index,
    })),
    createdAt: user.createdAt?.toISOString() ?? new Date().toISOString(),
  };
}

export function serializePortfolio(portfolio: IPortfolio): PortfolioData {
  return {
    id: portfolio._id.toString(),
    userId: portfolio.userId.toString(),
    templateId: portfolio.templateId,
    isPublished: portfolio.isPublished,
    colorScheme: portfolio.colorScheme,
    fontStyle: portfolio.fontStyle,
    sections: {
      showHero: portfolio.sections.showHero,
      showProjects: portfolio.sections.showProjects,
      showSkills: portfolio.sections.showSkills,
      showExperience: portfolio.sections.showExperience,
      showContact: portfolio.sections.showContact,
    },
    updatedAt: portfolio.updatedAt?.toISOString() ?? new Date().toISOString(),
  };
}

export function serializeProject(project: IProject): ProjectData {
  return {
    id: project._id.toString(),
    userId: project.userId.toString(),
    title: project.title,
    description: project.description,
    thumbnail: project.thumbnail,
    techStack: project.techStack ?? [],
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    featured: project.featured,
    order: project.order,
    createdAt: project.createdAt?.toISOString() ?? new Date().toISOString(),
  };
}

export function serializeExperience(experience: IExperience): ExperienceData {
  return {
    id: experience._id.toString(),
    userId: experience.userId.toString(),
    type: experience.type,
    title: experience.title,
    company: experience.company,
    duration: experience.duration,
    description: experience.description,
    order: experience.order,
  };
}

export function serializeAnalytics(entry: IAnalytics): AnalyticsData {
  return {
    id: entry._id.toString(),
    portfolioId: entry.portfolioId.toString(),
    visitorIp: entry.visitorIp,
    country: entry.country,
    device: entry.device,
    referrer: entry.referrer,
    visitedAt: entry.visitedAt?.toISOString() ?? new Date().toISOString(),
  };
}
