import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Project from "@/models/Project";
import { serializeProject } from "@/lib/serialize";

export async function GET(): Promise<NextResponse> {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const projects = await Project.find({ userId: session.user.id }).sort({
      order: 1,
      createdAt: 1,
    });

    return NextResponse.json({ data: projects.map(serializeProject) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as Record<string, unknown>;
    if (typeof body.title !== "string" || body.title.trim() === "") {
      return NextResponse.json(
        { message: "Title is required" },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const count = await Project.countDocuments({ userId: session.user.id });
    const project = await Project.create({
      ...body,
      userId: session.user.id,
      order: count,
    });

    return NextResponse.json(
      { data: serializeProject(project) },
      { status: 201 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ message }, { status: 500 });
  }
}
