"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Product } from "@/types/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

export const productsColumns: ColumnDef<Product>[] = [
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

  // 3. Product ID Column
  {
    accessorKey: "id",
    id: "id",
    header: "Product ID",
    cell: ({ row }) => <span className="font-mono text-xs text-muted-foreground">{row.getValue("id")}</span>,
    enableSorting: true,
  },

  // 4. Product Name Column
  {
    accessorKey: "name",
    id: "name",
    header: "Product Name",
    cell: ({ row }) => <span className="font-semibold text-foreground">{row.getValue("name")}</span>,
    enableSorting: true,
  },

  // 5. Category Column
  {
    accessorKey: "category",
    id: "category",
    header: "Category",
    cell: ({ row }) => <span className="text-muted-foreground">{row.getValue("category")}</span>,
    enableSorting: true,
  },

  // 6. Price Column
  {
    accessorKey: "price",
    id: "price",
    header: "Unit Price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(price);
      return <span className="font-medium text-foreground">{formatted}</span>;
    },
    enableSorting: true,
  },

  // 7. Stock Column
  {
    accessorKey: "stock",
    id: "stock",
    header: "Stock Quantity",
    cell: ({ row }) => {
      const stock = row.getValue("stock") as number;
      return (
        <span className={`text-xs ${stock <= 5 ? "text-amber-500 font-bold" : "text-muted-foreground"}`}>
          {stock} pcs
        </span>
      );
    },
    enableSorting: true,
  },

  // 8. Status Column
  {
    accessorKey: "status",
    id: "status",
    header: "Availability",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      
      let variant: "success" | "warning" | "destructive" = "success";
      let label = "In Stock";
      
      if (status === "low-stock") {
        variant = "warning";
        label = "Low Stock";
      } else if (status === "out-of-stock") {
        variant = "destructive";
        label = "Out of Stock";
      }

      return (
        <Badge variant={variant} className="capitalize text-[10px] font-semibold tracking-wider whitespace-nowrap">
          {label}
        </Badge>
      );
    },
    enableSorting: true,
  },

  // 9. Created At Date Column
  {
    accessorKey: "createdAt",
    id: "createdAt",
    header: "Added Date",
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
