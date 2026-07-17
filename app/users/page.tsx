"use client";

import { Suspense } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { Users, UserCheck, ShieldAlert, Award } from "lucide-react";
import { ServerDataTable } from "@/components/table/server-data-table";
import { usersColumns } from "@/columns/users-columns";
import { fetchUsers } from "@/lib/api/users";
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
import { User } from "@/types/table";

// 1. Double check Next.js 15 App router requirement
function UsersTable() {
  // 2. Drive all state from the URL Query parameters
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

  // 3. TanStack Query integration
  const queryKey = tableQueryKeys.list(
    "users",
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
      fetchUsers({
        page,
        limit,
        search,
        sortBy,
        sortOrder,
        role: filters.role,
        status: filters.status,
      }),
    placeholderData: keepPreviousData, // preserves previous page data while loading new page (prevents layout shifts and page flickering)
  });

  // 4. Custom Filters UI (passed via props to the generic toolbar)
  const customFiltersNode = (
    <>
      <Select
        value={filters.role || "all"}
        onValueChange={(val) =>
          setQueryParams({ role: val === "all" ? undefined : val })
        }
      >
        <SelectTrigger className="h-9 w-[130px] text-xs border-border">
          <SelectValue placeholder="System Role" />
        </SelectTrigger>
        <SelectContent className="border-border">
          <SelectItem value="all" className="text-xs">All Roles</SelectItem>
          <SelectItem value="admin" className="text-xs">Admin</SelectItem>
          <SelectItem value="manager" className="text-xs">Manager</SelectItem>
          <SelectItem value="user" className="text-xs">User</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.status || "all"}
        onValueChange={(val) =>
          setQueryParams({ status: val === "all" ? undefined : val })
        }
      >
        <SelectTrigger className="h-9 w-[130px] text-xs border-border">
          <SelectValue placeholder="Account Status" />
        </SelectTrigger>
        <SelectContent className="border-border">
          <SelectItem value="all" className="text-xs">All Statuses</SelectItem>
          <SelectItem value="active" className="text-xs">Active</SelectItem>
          <SelectItem value="pending" className="text-xs">Pending</SelectItem>
          <SelectItem value="inactive" className="text-xs">Inactive</SelectItem>
        </SelectContent>
      </Select>
    </>
  );

  // 5. Expandable Row Subcomponent (displays user metadata details)
  const renderRowDetails = ({ row }: { row: Row<User> }) => {
    const user = row.original;
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm p-2 animate-in fade-in-50 duration-200">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">System Identification</p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Record ID:</span>{" "}
            <span className="font-mono text-xs">{user.id}</span>
          </p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Scope:</span> Global Enterprise
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Communications</p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Primary Email:</span>{" "}
            <a
              href={`mailto:${user.email}`}
              className="text-primary hover:underline underline-offset-4"
            >
              {user.email}
            </a>
          </p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Email Status:</span> Verified
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Account Audit</p>
          <p className="text-foreground">
            <span className="text-muted-foreground font-medium">Registered On:</span>{" "}
            <span>
              {new Date(user.createdAt).toLocaleDateString("en-US", {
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
            <span className="text-muted-foreground font-medium">Provision Mode:</span> Server Mock
          </p>
        </div>
      </div>
    );
  };

  // 6. Action for Bulk Deletions
  const handleBulkDelete = (selectedUsers: User[]) => {
    alert(
      `[Action Triggered] Bulk delete requested for:\n${selectedUsers
        .map((u) => `- ${u.name} (${u.id})`)
        .join("\n")}`
    );
  };

  return (
    <main className="flex-1 space-y-6 p-6 md:p-8 max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-purple-400 to-primary-foreground bg-clip-text text-transparent">
            User Directory
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage, filter, and audit system users, active permissions, and connection logs.
          </p>
        </div>
      </div>

      {/* Metrics Summary Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="rounded-xl border border-border bg-card/50 hover:bg-card hover:shadow-md hover:shadow-primary/5 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 p-5 backdrop-blur-md flex items-center gap-4 group cursor-pointer">
          <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Directory</p>
            <p className="text-2xl font-bold mt-0.5">{data?.totalRecords ?? 0}</p>
          </div>
        </div>
        {/* Metric 2 */}
        <div className="rounded-xl border border-border bg-card/50 hover:bg-card hover:shadow-md hover:shadow-emerald-500/5 hover:-translate-y-1 hover:border-emerald-500/30 transition-all duration-300 p-5 backdrop-blur-md flex items-center gap-4 group cursor-pointer">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Active Status</p>
            <p className="text-2xl font-bold mt-0.5">33</p>
          </div>
        </div>
        {/* Metric 3 */}
        <div className="rounded-xl border border-border bg-card/50 hover:bg-card hover:shadow-md hover:shadow-amber-500/5 hover:-translate-y-1 hover:border-amber-500/30 transition-all duration-300 p-5 backdrop-blur-md flex items-center gap-4 group cursor-pointer">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform duration-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Pending Approvals</p>
            <p className="text-2xl font-bold mt-0.5">8</p>
          </div>
        </div>
        {/* Metric 4 */}
        <div className="rounded-xl border border-border bg-card/50 hover:bg-card hover:shadow-md hover:shadow-purple-500/5 hover:-translate-y-1 hover:border-purple-500/30 transition-all duration-300 p-5 backdrop-blur-md flex items-center gap-4 group cursor-pointer">
          <div className="p-3 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Privileged Roles</p>
            <p className="text-2xl font-bold mt-0.5">17</p>
          </div>
        </div>
      </div>

      {/* Main Server DataTable Component */}
      <div className="mt-2">
        <ServerDataTable
          columns={usersColumns}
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
          resourceName="users"
          renderSubComponent={renderRowDetails}
          onBulkDelete={handleBulkDelete}
        />
      </div>
    </main>
  );
}

export default function UsersPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background text-center p-8">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="text-xs text-muted-foreground animate-pulse">Synchronizing directory workspace...</p>
      </div>
    }>
      <UsersTable />
    </Suspense>
  );
}
