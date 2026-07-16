export type SortOrder = "asc" | "desc";

export interface SortState {
  sortBy: string;
  sortOrder: SortOrder;
}

export interface PaginationState {
  page: number;
  limit: number;
}

export interface TableQueryParams extends PaginationState, SortState {
  search?: string;
  visible_cols?: string; // Comma-separated list of visible column IDs to persist
  [key: string]: any;    // Any arbitrary custom filters (e.g., status, role)
}

export interface ServerTableResponse<T> {
  data: T[];
  totalRecords: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user" | "manager";
  status: "active" | "inactive" | "pending";
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "in-stock" | "low-stock" | "out-of-stock";
  createdAt: string;
}
