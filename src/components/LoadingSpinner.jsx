
import { LoaderCircle } from "lucide-react";

export default function LoadingSpinner({
  text = "Loading, please wait...",
}) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3">
      <LoaderCircle className="h-10 w-10 animate-spin text-primary" />
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
