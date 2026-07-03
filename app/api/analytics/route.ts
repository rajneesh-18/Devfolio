import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Portfolio from "@/models/Portfolio";
import Analytics from "@/models/Analytics";
import { getAnalyticsSummary } from "@/lib/data";
import type { DeviceType } from "@/types";

export async function GET(): Promise<NextResponse> {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    let portfolio = await Portfolio.findOne({ userId: session.user.id });
    if (!portfolio) {
      portfolio = await Portfolio.create({ userId: session.user.id });
    }

    const summary = await getAnalyticsSummary(portfolio._id.toString());
    return NextResponse.json({ data: summary });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = (await request.json()) as {
      portfolioId?: string;
      device?: DeviceType;
      referrer?: string;
      country?: string;
    };

    if (!body.portfolioId) {
      return NextResponse.json(
        { message: "portfolioId is required" },
        { status: 400 }
      );
    }

    const forwarded = request.headers.get("x-forwarded-for") ?? "";
    const visitorIp = forwarded.split(",")[0]?.trim() ?? "";

    await connectToDatabase();
    await Analytics.create({
      portfolioId: body.portfolioId,
      visitorIp,
      country: body.country ?? "",
      device: body.device ?? "desktop",
      referrer: body.referrer ?? "",
    });

    return NextResponse.json({ message: "Recorded" }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ message }, { status: 500 });
  }
}
