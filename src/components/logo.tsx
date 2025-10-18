import { cn } from "@/lib/utils";
import { ShieldCheck } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <ShieldCheck className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold tracking-tight text-foreground">
        FlowIDQ
      </span>
    </div>
  );
}
