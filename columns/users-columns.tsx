"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ChevronDown, ChevronRight } from "lucide-react";
import { User } from "@/types/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

export const usersColumns: ColumnDef<User>[] = [
  // 1. Row Selection Checkbox
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },

  // 2. Row Expansion Toggle
  {
    id: "expander",
    header: () => <span className="sr-only">Details</span>,
    cell: ({ row }) => (
      <button
        onClick={(e) => {
          e.stopPropagation();
          row.toggleExpanded();
        }}
        className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-muted/40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer border border-transparent hover:border-border"
        title="Toggle Details"
      >
        {row.getIsExpanded() ? (
          <ChevronDown className="h-4 w-4 text-primary" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </button>
    ),
    enableSorting: false,
    enableHiding: false,
  },

  // 3. User Identifier Column
  {
    accessorKey: "id",
    id: "id",
    header: "User ID",
    cell: ({ row }) => <span className="font-mono text-xs text-muted-foreground">{row.getValue("id")}</span>,
    enableSorting: true,
  },

  // 4. Name Column
  {
    accessorKey: "name",
    id: "name",
    header: "Name",
    cell: ({ row }) => <span className="font-semibold text-foreground">{row.getValue("name")}</span>,
    enableSorting: true,
  },

  // 5. Email Column
  {
    accessorKey: "email",
    id: "email",
    header: "Email Address",
    cell: ({ row }) => <span className="text-muted-foreground">{row.getValue("email")}</span>,
    enableSorting: true,
  },

  // 6. Role Column
  {
    accessorKey: "role",
    id: "role",
    header: "System Role",
    cell: ({ row }) => {
      const role = row.getValue("role") as string;
      return (
        <Badge variant="outline" className="capitalize text-[10px] font-semibold tracking-wider font-sans border-primary/20 bg-primary/5 text-primary">
          {role}
        </Badge>
      );
    },
    enableSorting: true,
  },

  // 7. Status Column
  {
    accessorKey: "status",
    id: "status",
    header: "Account Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      
      let variant: "success" | "warning" | "destructive" = "success";
      if (status === "pending") variant = "warning";
      if (status === "inactive") variant = "destructive";

      return (
        <Badge variant={variant} className="capitalize text-[10px] font-semibold tracking-wider">
          {status}
        </Badge>
      );
    },
    enableSorting: true,
  },

  // 8. Created At Date Column
  {
    accessorKey: "createdAt",
    id: "createdAt",
    header: "Joined Date",
    cell: ({ row }) => {
      const dateStr = row.getValue("createdAt") as string;
      const formatted = new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
      return <span className="text-muted-foreground text-xs">{formatted}</span>;
    },
    enableSorting: true,
  },
];
