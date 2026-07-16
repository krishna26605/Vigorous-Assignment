"use client";

import { useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ServerPaginationProps {
  page: number;
  limit: number;
  totalRecords: number;
  onParamsChange: (params: { page?: number; limit?: number }) => void;
}

export function ServerPagination({
  page,
  limit,
  totalRecords,
  onParamsChange,
}: ServerPaginationProps) {
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalRecords / limit)),
    [totalRecords, limit]
  );

  // Range of records shown
  const fromRecord = totalRecords === 0 ? 0 : (page - 1) * limit + 1;
  const toRecord = Math.min(page * limit, totalRecords);

  // Generate pagination items: e.g. [1, "ellipsis", 4, 5, 6, "ellipsis", 10]
  const pageNumbers = useMemo(() => {
    const list: (number | "ellipsis")[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        list.push(i);
      }
    } else {
      // Logic for ellipsis
      if (page <= 3) {
        list.push(1, 2, 3, 4, "ellipsis", totalPages);
      } else if (page >= totalPages - 2) {
        list.push(1, "ellipsis", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        list.push(1, "ellipsis", page - 1, page, page + 1, "ellipsis", totalPages);
      }
    }
    return list;
  }, [page, totalPages]);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 py-4 border-t border-border bg-card/30 dark:bg-card/5 backdrop-blur-sm rounded-b-xl">
      {/* Total records info */}
      <div className="text-sm text-muted-foreground order-2 sm:order-1">
        Showing <span className="font-medium text-foreground">{fromRecord}</span> to{" "}
        <span className="font-medium text-foreground">{toRecord}</span> of{" "}
        <span className="font-medium text-foreground">{totalRecords}</span> entries
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:gap-6 order-1 sm:order-2">
        {/* Page size selector */}
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-muted-foreground whitespace-nowrap">Rows per page</p>
          <Select
            value={String(limit)}
            onValueChange={(val) => {
              onParamsChange({ limit: Number(val), page: 1 });
            }}
          >
            <SelectTrigger className="h-8 w-[70px] border-border text-xs rounded-md">
              <SelectValue placeholder={String(limit)} />
            </SelectTrigger>
            <SelectContent className="border-border">
              {[5, 10, 20, 50, 100].map((size) => (
                <SelectItem key={size} value={String(size)} className="text-xs">
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Page buttons */}
        <div className="flex items-center gap-1">
          {/* First Page */}
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex border-border"
            onClick={() => onParamsChange({ page: 1 })}
            disabled={page === 1}
          >
            <span className="sr-only">Go to first page</span>
            <ChevronsLeft className="h-4 w-4" />
          </Button>

          {/* Prev Page */}
          <Button
            variant="outline"
            className="h-8 w-8 p-0 border-border"
            onClick={() => onParamsChange({ page: page - 1 })}
            disabled={page === 1}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {/* Numeric Page Buttons */}
          <div className="flex items-center gap-1">
            {pageNumbers.map((num, i) => {
              if (num === "ellipsis") {
                return (
                  <span
                    key={`ellipsis-${i}`}
                    className="flex h-8 w-8 items-center justify-center text-sm text-muted-foreground"
                  >
                    •••
                  </span>
                );
              }
              return (
                <Button
                  key={num}
                  variant={page === num ? "default" : "outline"}
                  className={`h-8 w-8 p-0 text-xs transition-all duration-200 border-border ${
                    page === num
                      ? "shadow-sm hover:bg-primary/95"
                      : "hover:bg-muted/40"
                  }`}
                  onClick={() => onParamsChange({ page: num })}
                >
                  {num}
                </Button>
              );
            })}
          </div>

          {/* Next Page */}
          <Button
            variant="outline"
            className="h-8 w-8 p-0 border-border"
            onClick={() => onParamsChange({ page: page + 1 })}
            disabled={page === totalPages}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Last Page */}
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex border-border"
            onClick={() => onParamsChange({ page: totalPages })}
            disabled={page === totalPages}
          >
            <span className="sr-only">Go to last page</span>
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
