"use client";

import React, { useMemo, useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  RowSelectionState,
  ExpandedState,
  getExpandedRowModel,
  Row,
  VisibilityState,
  Updater,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableLoading } from "./table-loading";
import { EmptyState } from "./empty-state";
import { ErrorState } from "./error-state";
import { TableToolbar } from "./table-toolbar";
import { ServerPagination } from "./server-pagination";
import { TableQueryParams } from "@/types/table";
import { exportToCSV } from "@/lib/utils";

interface ServerDataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalRecords: number;
  isLoading: boolean;
  isRefetching: boolean;
  error?: Error | null;
  onRetry?: () => void;
  // URL parameters from hook
  page: number;
  limit: number;
  search: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
  visibleColumns: string[] | null;
  filters?: Record<string, string>;
  onParamsChange: (params: Partial<TableQueryParams>) => void;
  onRefresh: () => void;
  // Options
  customFilters?: React.ReactNode;
  resourceName?: string; // used for export filename
  renderSubComponent?: (props: { row: Row<TData> }) => React.ReactNode;
  onBulkDelete?: (selectedRows: TData[]) => void;
}

export function ServerDataTable<TData, TValue>({
  columns,
  data,
  totalRecords,
  isLoading,
  isRefetching,
  error = null,
  onRetry,
  page,
  limit,
  search,
  sortBy,
  sortOrder,
  visibleColumns,
  filters,
  onParamsChange,
  onRefresh,
  customFilters,
  resourceName = "table-data",
  renderSubComponent,
  onBulkDelete,
}: ServerDataTableProps<TData, TValue>) {
  // 1. Local States for Table Selection & Expansion
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [expanded, setExpanded] = useState<ExpandedState>({});

  // 2. Map URL-based column visibility state
  const columnVisibility = useMemo(() => {
    if (!visibleColumns) return {};
    const visibility: Record<string, boolean> = {};
    columns.forEach((col) => {
      const colId = col.id || ('accessorKey' in col ? (col as { accessorKey?: string }).accessorKey : undefined);
      if (colId) {
        visibility[colId] = visibleColumns.includes(colId);
      }
    });
    return visibility;
  }, [visibleColumns, columns]);

  const handleColumnVisibilityChange = (updater: Updater<VisibilityState>) => {
    const nextVisibility = typeof updater === "function" ? updater(columnVisibility) : updater;
    // Map back which columns are visible
    const visibleIds = table
      .getAllColumns()
      .filter((col) => col.getCanHide() && nextVisibility[col.id] !== false)
      .map((col) => col.id);
    
    onParamsChange({ visible_cols: visibleIds.length > 0 ? visibleIds.join(",") : undefined });
  };

  // 3. Initialize React Table instance
  const table = useReactTable({
    data,
    columns,
    state: {
      columnVisibility,
      rowSelection,
      expanded,
    },
    onRowSelectionChange: setRowSelection,
    onExpandedChange: setExpanded,
    onColumnVisibilityChange: handleColumnVisibilityChange,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: () => !!renderSubComponent,
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
  });

  const selectedRows = table.getSelectedRowModel().flatRows.map((r) => r.original);
  const selectedRowsCount = selectedRows.length;

  // 4. Handle Sorting Header Clicks
  const handleSort = (columnId: string, canSort: boolean) => {
    if (!canSort) return;
    const isCurrent = sortBy === columnId;
    const nextOrder = isCurrent && sortOrder === "asc" ? "desc" : "asc";
    onParamsChange({
      sort_by: columnId,
      sort_order: nextOrder,
      page: 1, // Reset page on sort change
    });
  };

  // 5. Handles CSV Exports
  const handleExportCSV = () => {
    if (!data.length) return;
    // Export full current page
    exportToCSV(data as unknown as Record<string, unknown>[], `${resourceName}-export.csv`);
  };

  const handleBulkExportCSV = () => {
    if (!selectedRows.length) return;
    exportToCSV(selectedRows as unknown as Record<string, unknown>[], `${resourceName}-selected-export.csv`);
  };

  const handleBulkDeleteAction = () => {
    if (onBulkDelete && selectedRows.length > 0) {
      onBulkDelete(selectedRows);
      setRowSelection({}); // reset selection after action
    }
  };

  // 6. Handle Reset Filters from empty state
  const handleResetAllFilters = () => {
    const resetParams: Partial<TableQueryParams> = {
      search: "",
      page: 1,
      sort_by: "",
      sort_order: "asc",
    };

    if (filters) {
      Object.keys(filters).forEach((key) => {
        resetParams[key] = "";
      });
    } else {
      resetParams.role = "";
      resetParams.status = "";
    }

    onParamsChange(resetParams);
  };

  // Show error view if API request fails
  if (error) {
    return <ErrorState error={error} onRetry={onRetry} />;
  }

  // Show skeleton layout during the initial loading phase (only when no data is cached)
  if (isLoading && data.length === 0) {
    return (
      <div className="space-y-4">
        {/* Mock toolbar to keep UI stable */}
        <div className="h-10 w-full rounded-lg bg-card/10 animate-pulse border border-border" />
        <TableLoading columnsCount={columns.length} rowsCount={limit} hasSelection={columns.some(c => c.id === "select")} />
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-4 animate-in fade-in-30 duration-300">
      {/* Table Toolbar */}
      <TableToolbar
        table={table}
        search={search}
        onSearchChange={(val) => onParamsChange({ search: val, page: 1 })}
        onRefresh={onRefresh}
        isRefetching={isRefetching}
        customFilters={customFilters}
        onExport={data.length > 0 ? handleExportCSV : undefined}
        selectedRowsCount={selectedRowsCount}
        onBulkDelete={onBulkDelete ? handleBulkDeleteAction : undefined}
        onBulkExport={handleBulkExportCSV}
      />

      {/* Main Table Card */}
      <div className="relative w-full rounded-xl border border-border bg-card/85 dark:bg-card/15 backdrop-blur-md overflow-hidden shadow-2xl">
        
        {/* Background fetch overlay indicator */}
        {isRefetching && (
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary/30 via-primary to-primary/30 animate-pulse z-20" />
        )}

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const canSort = header.column.getCanSort();
                    const isSorted = sortBy === header.column.id;
                    
                    return (
                      <TableHead key={header.id} className="whitespace-nowrap select-none">
                        {header.isPlaceholder ? null : (
                          <div
                            onClick={() => handleSort(header.column.id, canSort)}
                            className={`flex items-center gap-2 ${
                              canSort ? "cursor-pointer hover:text-foreground transition-colors group" : ""
                            }`}
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                            {canSort && (
                              <span className="text-muted-foreground/50 group-hover:text-muted-foreground transition-colors">
                                {isSorted ? (
                                  sortOrder === "asc" ? (
                                    <ArrowUp className="h-3.5 w-3.5 text-primary" />
                                  ) : (
                                    <ArrowDown className="h-3.5 w-3.5 text-primary" />
                                  )
                                ) : (
                                  <ArrowUpDown className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                )}
                              </span>
                            )}
                          </div>
                        )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {data.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <React.Fragment key={row.id}>
                    <TableRow data-state={row.getIsSelected() && "selected"}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                    
                    {/* Expanded Detail Row */}
                    {row.getIsExpanded() && renderSubComponent && (
                      <TableRow className="bg-muted/10 hover:bg-muted/10">
                        <TableCell colSpan={row.getVisibleCells().length} className="p-6">
                          <div className="rounded-lg border border-border bg-card/30 p-4">
                            {renderSubComponent({ row })}
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={table.getAllColumns().length}
                    className="h-24 text-center border-b-0"
                  >
                    <div className="py-12">
                      <EmptyState onReset={handleResetAllFilters} />
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Server-side Pagination footer */}
        {data.length > 0 && (
          <ServerPagination
            page={page}
            limit={limit}
            totalRecords={totalRecords}
            onParamsChange={onParamsChange}
          />
        )}
      </div>
    </div>
  );
}
