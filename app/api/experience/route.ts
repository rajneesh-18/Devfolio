import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Experience from "@/models/Experience";
import { serializeExperience } from "@/lib/serialize";

export async function GET(): Promise<NextResponse> {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const entries = await Experience.find({ userId: session.user.id }).sort({
      order: 1,
    });

    return NextResponse.json({ data: entries.map(serializeExperience) });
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
    if (typeof body.title !== "string" || typeof body.company !== "string") {
      return NextResponse.json(
        { message: "Title and company are required" },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const count = await Experience.countDocuments({ userId: session.user.id });
    const entry = await Experience.create({
      ...body,
      userId: session.user.id,
      order: count,
    });

    return NextResponse.json(
      { data: serializeExperience(entry) },
      { status: 201 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ message }, { status: 500 });
  }
}
