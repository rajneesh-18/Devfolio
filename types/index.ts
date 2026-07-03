export type TemplateId =
  | "minimal"
  | "darkpro"
  | "gradient"
  | "sidebar"
  | "timeline"
  | "grid";

export type ColorSchemeId =
  | "default"
  | "ocean"
  | "sunset"
  | "forest"
  | "rose"
  | "midnight";

export type SkillCategory = "Frontend" | "Backend" | "Tools";

export type SkillLevel = "Beginner" | "Intermediate" | "Expert";

export type ExperienceType = "work" | "education";

export type DeviceType = "desktop" | "mobile" | "tablet";

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
}

export interface Skill {
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  order: number;
}

export interface PortfolioSections {
  showHero: boolean;
  showProjects: boolean;
  showSkills: boolean;
  showExperience: boolean;
  showContact: boolean;
}

export interface UserData {
  id: string;
  name: string;
  email: string;
  avatar: string;
  username: string;
  bio: string;
  location: string;
  socialLinks: SocialLinks;
  skills: Skill[];
  createdAt: string;
}

export interface PortfolioData {
  id: string;
  userId: string;
  templateId: TemplateId;
  isPublished: boolean;
  colorScheme: string;
  fontStyle: string;
  sections: PortfolioSections;
  updatedAt: string;
}

export interface ProjectData {
  id: string;
  userId: string;
  title: string;
  description: string;
  thumbnail: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  order: number;
  createdAt: string;
}

export interface ExperienceData {
  id: string;
  userId: string;
  type: ExperienceType;
  title: string;
  company: string;
  duration: string;
  description: string;
  order: number;
}

export interface AnalyticsData {
  id: string;
  portfolioId: string;
  visitorIp: string;
  country: string;
  device: DeviceType;
  referrer: string;
  visitedAt: string;
}

export interface AnalyticsSummary {
  totalViews: number;
  byDevice: Array<{ device: string; count: number }>;
  byDay: Array<{ date: string; count: number }>;
  topReferrers: Array<{ referrer: string; count: number }>;
}

export interface PublicPortfolio {
  user: UserData;
  portfolio: PortfolioData;
  projects: ProjectData[];
  experience: ExperienceData[];
}

export interface ActionResult<T = undefined> {
  success: boolean;
  message: string;
  data?: T;
}
