"use client";

import { useCallback, useEffect, useState } from "react";
import type { AnalyticsSummary } from "@/types";

interface UseAnalyticsResult {
  summary: AnalyticsSummary | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

/**
 * Client hook that loads the analytics summary for the signed-in user's
 * portfolio, exposing loading and error states for the dashboard chart.
 */
export function useAnalytics(): UseAnalyticsResult {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/analytics", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Failed to load analytics.");
      }
      const json = (await response.json()) as { data: AnalyticsSummary };
      setSummary(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { summary, isLoading, error, refresh };
}
