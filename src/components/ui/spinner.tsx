import { LoaderIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SpinnerCustomProps extends React.ComponentProps<"svg"> {
  text?: string;
  className?: string;
}

function Spinner({ className, ...props }: SpinnerCustomProps) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("h-5 w-5 animate-spin", className)}
      {...props}
    />
  );
}

export function SpinnerCustom({ text, className }: { text?: string; className?: string }) {
  return (
    <div className="flex items-center gap-2">
      <Spinner className={className} />
      {text && <span className={cn("text-sm text-muted-foreground", className)}>{text}</span>}
    </div>
  );
}