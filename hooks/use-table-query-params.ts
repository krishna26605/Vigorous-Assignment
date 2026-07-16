"use client";

import { useCallback, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { TableQueryParams, SortOrder } from "@/types/table";

export function useTableQueryParams(defaultLimit = 10) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // 1. Parse standard URL parameters
  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || defaultLimit;
  const search = searchParams.get("search") || "";
  const sortBy = searchParams.get("sort_by") || "";
  const sortOrder = (searchParams.get("sort_order") as SortOrder) || "asc";

  // 2. Column visibility persistence (comma separated list of hidden or visible column IDs)
  // Let's store visible columns as visible_cols. If it is null, it means use default visibility.
  const visibleColumns = searchParams.get("visible_cols")
    ? searchParams.get("visible_cols")!.split(",")
    : null;

  // 3. Extract custom filters (any URL parameter that is not a core standard parameter)
  const customFilters = useCallback(() => {
    const filters: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      if (
        !["page", "limit", "search", "sort_by", "sort_order", "visible_cols"].includes(key)
      ) {
        filters[key] = value;
      }
    });
    return filters;
  }, [searchParams]);

  // 4. Update query parameters in URL
  const setQueryParams = useCallback(
    (newParams: Partial<TableQueryParams>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(newParams).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      // Crucial UX check: Reset page to 1 if we're searching, filtering, or sorting,
      // UNLESS the update explicitly sets a page number (e.g. clicking next page).
      const isResetTriggerParam = Object.keys(newParams).some(
        (key) => key !== "page" && key !== "limit" && key !== "visible_cols"
      );

      if (isResetTriggerParam && !newParams.hasOwnProperty("page")) {
        params.set("page", "1");
      }

      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [searchParams, pathname, router]
  );

  // 5. Reset all query parameters to default state
  const resetQueryParams = useCallback(() => {
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  }, [pathname, router]);

  return {
    page,
    limit,
    search,
    sortBy,
    sortOrder,
    visibleColumns,
    filters: customFilters(),
    setQueryParams,
    resetQueryParams,
    isTransitionPending: isPending,
  };
}
