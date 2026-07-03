"use client";

import { useCallback, useEffect, useState } from "react";
import type { PortfolioData } from "@/types";

interface UsePortfolioResult {
  portfolio: PortfolioData | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

/**
 * Client hook that loads the signed-in user's portfolio from the API.
 * Handles loading and error states for data-fetching components.
 */
export function usePortfolio(): UsePortfolioResult {
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/portfolio", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Failed to load portfolio.");
      }
      const json = (await response.json()) as { data: PortfolioData };
      setPortfolio(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { portfolio, isLoading, error, refresh };
}
