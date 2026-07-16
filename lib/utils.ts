import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function exportToCSV(data: Record<string, unknown>[], filename: string) {
  if (!data || !data.length) return;
  
  // Extract headers
  const headers = Object.keys(data[0]);
  
  const csvRows = [
    headers.join(","), // header row
    ...data.map((row) =>
      headers
        .map((fieldName) => {
          const value = row[fieldName];
          const escaped = ("" + (value ?? "")).replace(/"/g, '""'); // Escapes quotes for standard CSV syntax
          return `"${escaped}"`;
        })
        .join(",")
    ),
  ];
  
  const csvString = csvRows.join("\n");
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
