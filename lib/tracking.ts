import { headers } from "next/headers";
import { connectToDatabase } from "@/lib/mongodb";
import Analytics from "@/models/Analytics";
import type { DeviceType } from "@/types";

function detectDevice(userAgent: string): DeviceType {
  const ua = userAgent.toLowerCase();
  if (/mobile|iphone|android.+mobile/.test(ua)) {
    return "mobile";
  }
  if (/ipad|tablet|android/.test(ua)) {
    return "tablet";
  }
  return "desktop";
}

/**
 * Records a single portfolio visit using request headers. Failures are
 * swallowed so a tracking error never breaks the public page render.
 */
export async function recordVisit(portfolioId: string): Promise<void> {
  try {
    const headerList = headers();
    const userAgent = headerList.get("user-agent") ?? "";
    const forwarded = headerList.get("x-forwarded-for") ?? "";
    const visitorIp = forwarded.split(",")[0]?.trim() ?? "";
    const referrer = headerList.get("referer") ?? "";

    await connectToDatabase();
    await Analytics.create({
      portfolioId,
      visitorIp,
      country: headerList.get("x-vercel-ip-country") ?? "",
      device: detectDevice(userAgent),
      referrer,
    });
  } catch {
    // Analytics is best-effort; never block the page render on failure.
  }
}
