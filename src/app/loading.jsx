
import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <LoaderCircle className="h-10 w-10 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">
          Loading, please wait...
        </p>
      </div>
    </main>
  );
}
