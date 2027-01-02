import { cn } from "@/lib/utils";

/** One layer of moving water. The path repeats at its midpoint, so the `wave` keyframes loop. */
export function Wave({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 2880 200"
      preserveAspectRatio="none"
      className={cn("absolute bottom-0 left-0 w-[200%] min-w-[1800px] fill-current", className)}
    >
      <path d="M0 100C240 0 480 0 720 100S1200 200 1440 100S1920 0 2160 100S2640 200 2880 100V201H0Z" />
    </svg>
  );
}
