import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import Portfolio from "@/models/Portfolio";
import Project from "@/models/Project";
import Experience from "@/models/Experience";
import {
  serializeExperience,
  serializePortfolio,
  serializeProject,
  serializeUser,
} from "@/lib/serialize";
import { renderResumePdf } from "@/lib/resume";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: { username: string } }
): Promise<NextResponse> {
  try {
    await connectToDatabase();

    const user = await User.findOne({
      username: params.username.toLowerCase(),
    });
    if (!user) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    const portfolio = await Portfolio.findOne({ userId: user._id });
    if (!portfolio) {
      return NextResponse.json(
        { message: "Portfolio not found" },
        { status: 404 }
      );
    }

    const [projects, experience] = await Promise.all([
      Project.find({ userId: user._id }).sort({ order: 1, createdAt: 1 }),
      Experience.find({ userId: user._id }).sort({ order: 1 }),
    ]);

    const buffer = await renderResumePdf({
      user: serializeUser(user),
      portfolio: serializePortfolio(portfolio),
      projects: projects.map(serializeProject),
      experience: experience.map(serializeExperience),
    });

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${params.username}-resume.pdf"`,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ message }, { status: 500 });
  }
}
