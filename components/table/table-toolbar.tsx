"use client";

import React, { useEffect, useState, useRef } from "react";
import { Table } from "@tanstack/react-table";
import {
  Download,
  Loader2,
  RefreshCw,
  Search,
  Settings2,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TableToolbarProps<TData> {
  table: Table<TData>;
  search: string;
  onSearchChange: (value: string) => void;
  onRefresh: () => void;
  isRefetching?: boolean;
  customFilters?: React.ReactNode;
  onExport?: () => void;
  // Bulk Actions
  selectedRowsCount?: number;
  onBulkDelete?: () => void;
  onBulkExport?: () => void;
}

export function TableToolbar<TData>({
  table,
  search,
  onSearchChange,
  onRefresh,
  isRefetching = false,
  customFilters,
  onExport,
  selectedRowsCount = 0,
  onBulkDelete,
  onBulkExport,
}: TableToolbarProps<TData>) {
  const [localSearch, setLocalSearch] = useState(search);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const onSearchChangeRef = useRef(onSearchChange);

  // Keep onSearchChange fresh
  useEffect(() => {
    onSearchChangeRef.current = onSearchChange;
  }, [onSearchChange]);

  // Sync local search when URL param changes externally (e.g. on reset or direct navigation)
  useEffect(() => {
    setLocalSearch(search);
    // Clear any pending debounced search if search prop changes externally
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
  }, [search]);

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  const handleSearchChange = (value: string) => {
    setLocalSearch(value);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      onSearchChangeRef.current(value);
    }, 300);
  };

  const handleClearSearch = () => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    setLocalSearch("");
    onSearchChange("");
  };

  const hasSelectedRows = selectedRowsCount > 0;

  return (
    <div className="relative w-full mb-4">
      {/* Bulk Action Overlay: Slides in when rows are selected */}
      <div
        className={`absolute inset-0 flex items-center justify-between rounded-xl px-4 py-2 bg-primary/10 border border-primary/20 backdrop-blur-md transition-all duration-300 z-10 ${
          hasSelectedRows
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">
            {selectedRowsCount} row{selectedRowsCount > 1 ? "s" : ""} selected
          </span>
        </div>
        <div className="flex items-center gap-2">
          {onBulkExport && (
            <Button
              onClick={onBulkExport}
              variant="outline"
              size="sm"
              className="gap-2 h-8 text-xs border-primary/20 hover:bg-primary/20 text-primary hover:text-primary-foreground"
            >
              <Download className="h-3.5 w-3.5" />
              Export Selected
            </Button>
          )}
          {onBulkDelete && (
            <Button
              onClick={onBulkDelete}
              variant="destructive"
              size="sm"
              className="gap-2 h-8 text-xs shadow-none"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Selected
            </Button>
          )}
        </div>
      </div>

      {/* Standard Toolbar UI */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex flex-1 flex-col sm:flex-row gap-2 items-stretch sm:items-center">
          {/* Search bar */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
            <Input
              placeholder="Search all records..."
              value={localSearch}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-9 pr-8 h-9 border-border bg-card/10 text-xs"
            />
            {localSearch && (
              <button
                onClick={handleClearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 hover:text-foreground text-muted-foreground/60 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Custom Filters */}
          {customFilters && (
            <div className="flex flex-wrap items-center gap-2">
              {customFilters}
            </div>
          )}
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center justify-end gap-2">
          {/* Export button */}
          {onExport && (
            <Button
              onClick={onExport}
              variant="outline"
              size="sm"
              className="gap-2 h-9 border-border text-xs"
            >
              <Download className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="hidden sm:inline">Export CSV</span>
            </Button>
          )}

          {/* Column visibility selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 h-9 border-border text-xs"
              >
                <Settings2 className="h-3.5 w-3.5 text-muted-foreground" />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[180px] border-border bg-popover/90 backdrop-blur-md">
              <DropdownMenuLabel className="text-xs">Toggle columns</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {table
                .getAllColumns()
                .filter((col) => col.getCanHide())
                .map((col) => (
                  <DropdownMenuCheckboxItem
                    key={col.id}
                    className="capitalize text-xs"
                    checked={col.getIsVisible()}
                    onCheckedChange={(value) => col.toggleVisibility(!!value)}
                  >
                    {col.id.replace(/_/g, " ")}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Manual refresh button */}
          <Button
            onClick={onRefresh}
            variant="outline"
            size="sm"
            className="h-9 w-9 p-0 border-border"
            disabled={isRefetching}
            title="Refresh Table Data"
          >
            {isRefetching ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground transition-colors" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
