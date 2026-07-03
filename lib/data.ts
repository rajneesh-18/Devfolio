import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import Portfolio from "@/models/Portfolio";
import Project from "@/models/Project";
import Experience from "@/models/Experience";
import Analytics from "@/models/Analytics";
import {
  serializeAnalytics,
  serializeExperience,
  serializePortfolio,
  serializeProject,
  serializeUser,
} from "@/lib/serialize";
import type {
  AnalyticsSummary,
  ExperienceData,
  PortfolioData,
  ProjectData,
  PublicPortfolio,
  UserData,
} from "@/types";

/**
 * Returns the signed-in user (serialized) or null when unauthenticated.
 */
export async function getCurrentUser(): Promise<UserData | null> {
  const session = await auth();
  if (!session?.user?.email) {
    return null;
  }

  await connectToDatabase();
  const user = await User.findOne({ email: session.user.email });
  return user ? serializeUser(user) : null;
}

/**
 * Fetches the current user's portfolio, creating a default one when absent.
 */
export async function ensurePortfolio(userId: string): Promise<PortfolioData> {
  await connectToDatabase();
  let portfolio = await Portfolio.findOne({ userId });
  if (!portfolio) {
    portfolio = await Portfolio.create({ userId });
  }
  return serializePortfolio(portfolio);
}

export async function getUserProjects(userId: string): Promise<ProjectData[]> {
  await connectToDatabase();
  const projects = await Project.find({ userId }).sort({ order: 1, createdAt: 1 });
  return projects.map(serializeProject);
}

export async function getUserExperience(
  userId: string
): Promise<ExperienceData[]> {
  await connectToDatabase();
  const experience = await Experience.find({ userId }).sort({ order: 1 });
  return experience.map(serializeExperience);
}

/**
 * Assembles the full public portfolio for a username. Returns null when the
 * user does not exist or their portfolio is unpublished.
 */
export async function getPublicPortfolio(
  username: string
): Promise<PublicPortfolio | null> {
  await connectToDatabase();
  const user = await User.findOne({ username: username.toLowerCase() });
  if (!user) {
    return null;
  }

  const portfolio = await Portfolio.findOne({ userId: user._id });
  if (!portfolio || !portfolio.isPublished) {
    return null;
  }

  const [projects, experience] = await Promise.all([
    Project.find({ userId: user._id }).sort({ order: 1, createdAt: 1 }),
    Experience.find({ userId: user._id }).sort({ order: 1 }),
  ]);

  return {
    user: serializeUser(user),
    portfolio: serializePortfolio(portfolio),
    projects: projects.map(serializeProject),
    experience: experience.map(serializeExperience),
  };
}

export async function getAnalyticsSummary(
  portfolioId: string
): Promise<AnalyticsSummary> {
  await connectToDatabase();
  const entries = await Analytics.find({ portfolioId }).sort({ visitedAt: -1 });
  const data = entries.map(serializeAnalytics);

  const deviceMap = new Map<string, number>();
  const dayMap = new Map<string, number>();
  const referrerMap = new Map<string, number>();

  for (const entry of data) {
    deviceMap.set(entry.device, (deviceMap.get(entry.device) ?? 0) + 1);

    const day = entry.visitedAt.slice(0, 10);
    dayMap.set(day, (dayMap.get(day) ?? 0) + 1);

    const referrer = entry.referrer || "direct";
    referrerMap.set(referrer, (referrerMap.get(referrer) ?? 0) + 1);
  }

  const byDay: AnalyticsSummary["byDay"] = [];
  for (let i = 6; i >= 0; i -= 1) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const key = date.toISOString().slice(0, 10);
    byDay.push({ date: key, count: dayMap.get(key) ?? 0 });
  }

  return {
    totalViews: data.length,
    byDevice: Array.from(deviceMap, ([device, count]) => ({ device, count })),
    byDay,
    topReferrers: Array.from(referrerMap, ([referrer, count]) => ({
      referrer,
      count,
    }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5),
  };
}
