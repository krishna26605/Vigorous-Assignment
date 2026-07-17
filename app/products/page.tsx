"use client";

import { Suspense } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { Package, Layers, AlertTriangle } from "lucide-react";
import { ServerDataTable } from "@/components/table/server-data-table";
import { productsColumns } from "@/columns/products-columns";
import { fetchProducts } from "@/lib/api/products";
import { useTableQueryParams } from "@/hooks/use-table-query-params";
import { tableQueryKeys } from "@/lib/query-keys";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Row } from "@tanstack/react-table";
import { Product } from "@/types/table";

function ProductsTable() {
  // 1. Synchronize table states from the URL Query parameters using the hook
  const {
    page,
    limit,
    search,
    sortBy,
    sortOrder,
    visibleColumns,
    filters,
    setQueryParams,
  } = useTableQueryParams(10); // default limit = 10

  // 2. TanStack Query integration (dynamic keys matching state dependencies)
  const queryKey = tableQueryKeys.list(
    "products",
    page,
    limit,
    search,
    sortBy,
    sortOrder,
    filters
  );

  const { data, isLoading, isRefetching, refetch, error } = useQuery({
    queryKey,
    queryFn: () =>
      fetchProducts({
        page,
        limit,
        search,
        sortBy,
        sortOrder,
        category: filters.category,
        status: filters.status,
      }),
    placeholderData: keepPreviousData, // preserves previous page layout while fetching
  });

  // 3. Custom Filters UI for products (category and stock status)
  const customFiltersNode = (
    <>
      <Select
        value={filters.category || "all"}
        onValueChange={(val) =>
          setQueryParams({ category: val === "all" ? undefined : val })
        }
      >
        <SelectTrigger className="h-9 w-[140px] text-xs border-border">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent className="border-border">
          <SelectItem value="all" className="text-xs">All Categories</SelectItem>
          <SelectItem value="Electronics" className="text-xs">Electronics</SelectItem>
          <SelectItem value="Furniture" className="text-xs">Furniture</SelectItem>
          <SelectItem value="Accessories" className="text-xs">Accessories</SelectItem>
          <SelectItem value="Apparel" className="text-xs">Apparel</SelectItem>
          <SelectItem value="Fitness" className="text-xs">Fitness</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.status || "all"}
        onValueChange={(val) =>
          setQueryParams({ status: val === "all" ? undefined : val })
        }
      >
        <SelectTrigger className="h-9 w-[140px] text-xs border-border">
          <SelectValue placeholder="Availability" />
        </SelectTrigger>
        <SelectContent className="border-border">
          <SelectItem value="all" className="text-xs">All Statuses</SelectItem>
          <SelectItem value="in-stock" className="text-xs">In Stock</SelectItem>
          <SelectItem value="low-stock" className="text-xs">Low Stock</SelectItem>
          <SelectItem value="out-of-stock" className="text-xs">Out of Stock</SelectItem>
        </SelectContent>
      </Select>
    </>
  );

  // 4. Expandable Row Subcomponent (displays metadata audits)
  const renderRowDetails = ({ row }: { row: Row<Product> }) => {
    const product = row.original;
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm p-2 animate-in fade-in-50 duration-200">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Warehouse Audit</p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Product ID:</span>{" "}
            <span className="font-mono text-xs">{product.id}</span>
          </p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Storage Bay:</span> Zone D, Shelf 14
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Pricing Details</p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Base Price:</span>{" "}
            <span>${product.price.toFixed(2)}</span>
          </p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Tax Category:</span> Standard (18%)
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">History Log</p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Added to System:</span>{" "}
            <span>
              {new Date(product.createdAt).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Data Integrity:</span> Verified Sync
          </p>
        </div>
      </div>
    );
  };

  // 5. Action for Bulk Deletions
  const handleBulkDelete = (selectedProducts: Product[]) => {
    alert(
      `[Action Triggered] Bulk delete requested for:\n${selectedProducts
        .map((p) => `- ${p.name} (${p.id})`)
        .join("\n")}`
    );
  };

  return (
    <main className="flex-1 space-y-6 p-6 md:p-8 max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-indigo-400 to-primary-foreground bg-clip-text text-transparent">
            Product Catalog
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Browse, sort, and manage system assets, inventory quantities, and pricing data.
          </p>
        </div>
      </div>

      {/* Metrics Summary Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="rounded-xl border border-border bg-card/50 hover:bg-card hover:shadow-md hover:shadow-primary/5 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 p-5 backdrop-blur-md flex items-center gap-4 group cursor-pointer">
          <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Catalog</p>
            <p className="text-2xl font-bold mt-0.5">{data?.totalRecords ?? 0}</p>
          </div>
        </div>
        {/* Metric 2 */}
        <div className="rounded-xl border border-border bg-card/50 hover:bg-card hover:shadow-md hover:shadow-indigo-500/5 hover:-translate-y-1 hover:border-indigo-500/30 transition-all duration-300 p-5 backdrop-blur-md flex items-center gap-4 group cursor-pointer">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Categories</p>
            <p className="text-2xl font-bold mt-0.5">5 Areas</p>
          </div>
        </div>
        {/* Metric 3 */}
        <div className="rounded-xl border border-border bg-card/50 hover:bg-card hover:shadow-md hover:shadow-amber-500/5 hover:-translate-y-1 hover:border-amber-500/30 transition-all duration-300 p-5 backdrop-blur-md flex items-center gap-4 group cursor-pointer">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform duration-300">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Low Stock alerts</p>
            <p className="text-2xl font-bold mt-0.5">7 items</p>
          </div>
        </div>
        {/* Metric 4 */}
        <div className="rounded-xl border border-border bg-card/50 hover:bg-card hover:shadow-md hover:shadow-destructive/5 hover:-translate-y-1 hover:border-destructive/30 transition-all duration-300 p-5 backdrop-blur-md flex items-center gap-4 group cursor-pointer">
          <div className="p-3 rounded-xl bg-destructive/10 text-destructive group-hover:scale-110 transition-transform duration-300">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Out of Stock</p>
            <p className="text-2xl font-bold mt-0.5">9 items</p>
          </div>
        </div>
      </div>

      {/* Main Server DataTable Component */}
      <div className="mt-2">
        <ServerDataTable
          columns={productsColumns}
          data={data?.data ?? []}
          totalRecords={data?.totalRecords ?? 0}
          isLoading={isLoading}
          isRefetching={isRefetching}
          error={error}
          onRetry={refetch}
          page={page}
          limit={limit}
          search={search}
          sortBy={sortBy}
          sortOrder={sortOrder}
          visibleColumns={visibleColumns}
          filters={filters}
          onParamsChange={setQueryParams}
          onRefresh={refetch}
          customFilters={customFiltersNode}
          resourceName="products"
          renderSubComponent={renderRowDetails}
          onBulkDelete={handleBulkDelete}
        />
      </div>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background text-center p-8">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="text-xs text-muted-foreground animate-pulse">Loading product database catalog...</p>
      </div>
    }>
      <ProductsTable />
    </Suspense>
  );
}
