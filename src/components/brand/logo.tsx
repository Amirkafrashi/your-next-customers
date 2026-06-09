import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

/** Placeholder logo — replace with final brand asset */
export function Logo({ className, showText = true, size = "md" }: LogoProps) {
  const sizes = { sm: "h-7 w-7", md: "h-9 w-9", lg: "h-11 w-11" };
  const textSizes = { sm: "text-base", md: "text-lg", lg: "text-xl" };

  return (
    <Link href="/" className={cn("flex items-center gap-2.5 group", className)}>
      <div
        className={cn(
          sizes[size],
          "rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/30 transition-shadow"
        )}
      >
        <span className="text-white font-bold text-xs">YNC</span>
      </div>
      {showText && (
        <span className={cn("font-semibold text-slate-900 tracking-tight", textSizes[size])}>
          Your Next <span className="text-indigo-600">Customers</span>
        </span>
      )}
    </Link>
  );
}
