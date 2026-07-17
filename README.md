# 🚀 Server-Driven Data Table

A production-ready, reusable **Server-Driven Data Table** built with **Next.js App Router**, **React**, **TypeScript**, **TanStack Table v8**, **TanStack Query**, **shadcn/ui**, and **Tailwind CSS**.

This project was developed as part of a frontend engineering assignment focused on building a scalable, reusable table component suitable for enterprise applications.

---

## 📌 Assignment Overview

In real-world applications, tables are rarely static. Most admin dashboards contain multiple tables such as:

* Users
* Products
* Orders
* Employees
* Customers

Although these pages display different data, they often require the same functionality:

* Server-side Pagination
* Server-side Sorting
* Server-side Search
* Filtering
* Loading States
* Refresh
* Column Visibility
* URL-based State Management

A common problem is that developers implement these features separately on every page, resulting in duplicated code, inconsistent behavior, and difficult maintenance.

The objective of this assignment was to design **one reusable table component** that could be used across multiple pages while keeping all table state synchronized with the URL.

---

# 💡 Solution

Instead of creating separate tables for each page, this project introduces a generic **`ServerDataTable`** component.

The component is completely dataset-agnostic and can be reused for any resource by simply providing:

* Column definitions
* API function
* Optional custom filters

It contains **no business-specific logic**, making it reusable across Users, Products, Orders, Employees, or any future datasets.

---

# 🏗 Architecture

```text
User Action
      │
      ▼
URL Query Parameters
(page, search, sort, filters)
      │
      ▼
useTableQueryParams()
      │
      ▼
TanStack Query
(Query Key)
      │
      ▼
API Request
      │
      ▼
Backend Server
      │
      ▼
Response
      │
      ▼
React Query Cache
      │
      ▼
ServerDataTable
      │
 ┌────┼────────┐
 │    │        │
 ▼    ▼        ▼
Toolbar Table Pagination
```

---

# ✨ Features

* ✅ Generic reusable `ServerDataTable`
* ✅ Default Dark Theme with responsive Light Theme Toggle
* ✅ Server-side Pagination
* ✅ Server-side Sorting
* ✅ Server-side Search with Debouncing
* ✅ Server-side Filtering
* ✅ URL-based State Management
* ✅ TanStack Query Caching
* ✅ Background Refetching
* ✅ Manual Refresh
* ✅ Column Visibility
* ✅ Row Selection
* ✅ Bulk Actions
* ✅ CSV Export
* ✅ Expandable Rows
* ✅ Empty State
* ✅ Error State
* ✅ Skeleton Loading
* ✅ Production-ready folder structure

---

# ⚙️ Tech Stack

* **Next.js (App Router)**
* **React**
* **TypeScript**
* **TanStack Table v8**
* **TanStack Query**
* **shadcn/ui**
* **Tailwind CSS**
* **Lucide React**

---

# 📂 Project Structure

```text
app/
├── products/
│   └── page.tsx            # Products catalog dashboard
├── users/
│   └── page.tsx            # Users directory dashboard
├── globals.css             # CSS styling tokens (with default Dark Mode theme)
├── layout.tsx              # Root HTML wrapper with theme checking script
├── page.tsx                # Index redirect page
└── providers.tsx           # React Query client provider
 
columns/
├── products-columns.tsx    # Column layouts for Products catalog
└── users-columns.tsx       # Column layouts for Users directory

components/
├── table/
│   ├── empty-state.tsx     # Display when zero records match filters
│   ├── error-state.tsx     # Display when queries fail with a retry CTA
│   ├── server-data-table.tsx # The reusable core presentation table component
│   ├── server-pagination.tsx # Reusable limit-size and numerical page navigation
│   ├── table-loading.tsx   # Skeleton layout displayed during cache-miss states
│   └── table-toolbar.tsx   # Reusable controls (column toggle, manual refresh, search, export)
└── ui/                     # Reusable primitive UI buttons, checkboxes, badges, and selects
    ├── theme-toggle.tsx    # Client-side Theme Toggle Button

hooks/
├── use-debounce.ts         # Delay text input queries to prevent visual stutters
└── use-table-query-params.ts # Custom URL search parameters controller hook

lib/
├── api/
│   ├── products.ts         # Simulated products database retrieval
│   └── users.ts            # Simulated users database retrieval
├── query-keys.ts           # Dynamic TanStack Query list caching configurations
└── utils.ts                # Client-side CSV exporters and styling overrides

types/
└── table.ts                # TypeScript interface mappings for core types
```

---

# 🔍 Key Concepts

## URL as the Single Source of Truth

The table state is stored in URL query parameters.

Example:

```text
/users?page=2&limit=10&search=john&sort_by=name&sort_order=asc&status=active
```

Benefits:

* Refresh-safe
* Shareable URLs
* Browser Back/Forward support
* Persistent table state

---

## TanStack Query

TanStack Query is responsible for:

* Fetching data
* Caching responses
* Background refetching
* Managing loading states
* Automatic updates when query parameters change

Query keys are generated from the current table state.

Example:

```ts
[
  "users",
  page,
  limit,
  search,
  sortBy,
  sortOrder,
  filters
]
```

---

## Reusability

The `ServerDataTable` does not know anything about Users, Products, or Orders.

It only requires:

* Columns
* Data
* Pagination state
* Sorting state
* Optional filters

This makes it reusable for any dataset.

---

# 🚀 Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open your browser at:

```text
http://localhost:3000/users
```
or
```text
http://localhost:3000/products
```

# 📦 Custom Shadcn Registry

This repository is published as a **Shadcn UI Registry** (GitHub-Only). You can install the premium custom components built in this project directly into *any* of your other React/Next.js projects using the `shadcn` CLI.

### Prerequisite
Ensure Shadcn UI is initialized in your target project:
```bash
npx shadcn@latest init
```

### Install Components

#### 1. Server Data Table
Installs the complete `ServerDataTable` package (includes pagination, skeletons, toolbar, query types, CSV exports, column visibility, and expandable rows):
```bash
npx shadcn@latest add krishna26605/Vigorous-Assignment/server-data-table
```

#### 2. Sidebar Layout
Installs the responsive sidebar navigation layout (includes the `SidebarLayout` component and theme switcher integration):
```bash
npx shadcn@latest add krishna26605/Vigorous-Assignment/sidebar-layout
```

---

# 📈 Possible Future Improvements

* Export to Excel
* Export to PDF
* Virtualized Rows
* Infinite Scrolling
* Column Reordering
* Column Resizing
* Saved Views
* Role-Based Column Permissions

---

# 👨💻 Author

**Krishna Nikam**

If you found this project useful, feel free to ⭐ the repository.
