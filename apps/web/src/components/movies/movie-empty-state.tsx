import { Film } from 'lucide-react';

export function MovieEmptyState() {
  return (
    <div
      className="
        flex min-h-64 flex-col items-center
        justify-center gap-3 rounded-xl
        border border-dashed px-6 py-12
        text-center
      "
    >
      <Film
        className="size-10 text-muted-foreground"
        aria-hidden="true"
      />

      <h2 className="text-lg font-semibold">
        No movies found
      </h2>

      <p className="max-w-sm text-sm text-muted-foreground">
        There are no movies matching your current selection.
      </p>
    </div>
  );
}
