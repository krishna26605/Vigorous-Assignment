import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface TableLoadingProps {
  columnsCount?: number;
  rowsCount?: number;
  hasSelection?: boolean;
}

export function TableLoading({ columnsCount = 5, rowsCount = 10, hasSelection = false }: TableLoadingProps) {
  return (
    <div className="w-full rounded-xl border border-border bg-card/20 backdrop-blur-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            {hasSelection && (
              <TableHead className="w-[50px] pl-4">
                <div className="h-4 w-4 animate-pulse rounded bg-muted" />
              </TableHead>
            )}
            {Array.from({ length: columnsCount }).map((_, i) => (
              <TableHead key={i}>
                <div className="h-4 w-20 animate-pulse rounded bg-muted" />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: rowsCount }).map((_, rowIndex) => (
            <TableRow key={rowIndex}>
              {hasSelection && (
                <TableCell className="w-[50px] pl-4">
                  <div className="h-4 w-4 animate-pulse rounded bg-muted" />
                </TableCell>
              )}
              {Array.from({ length: columnsCount }).map((_, colIndex) => {
                // Seeded width per column to avoid layout shifts on every pulse render
                const widths = ["w-32", "w-24", "w-28", "w-16", "w-36"];
                const widthClass = widths[colIndex % widths.length];
                return (
                  <TableCell key={colIndex}>
                    <div className={`h-5 animate-pulse rounded bg-muted/60 ${widthClass}`} />
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
