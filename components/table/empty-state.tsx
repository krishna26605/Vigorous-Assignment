import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
}

export function EmptyState({
  title = "No records found",
  description = "We couldn't find any results matching your search terms or filters. Try adjusting your settings.",
  onReset,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/10 p-8 text-center backdrop-blur-md animate-in fade-in-50 duration-500">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted/40 border border-border mb-6">
        <SearchX className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold tracking-tight text-foreground">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground mb-6 leading-relaxed">
        {description}
      </p>
      {onReset && (
        <Button onClick={onReset} variant="outline" size="sm" className="shadow-sm">
          Clear all filters
        </Button>
      )}
    </div>
  );
}
