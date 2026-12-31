import { cn } from "cn";
import type { PropsWithChildren } from "react";

interface ScrollingCarouselProps extends PropsWithChildren {
  className?: string;
  gap: number;
}

export function ScrollingCarousel({ className, children, gap }: ScrollingCarouselProps) {
  return (
    <div
      className={`w-full  overflow-x-auto flex scrollbar-none hover:pause-descendants hover:overflow-hidden bg-transparent gap-${gap} `}
    >
      <div
        className={cn(
          className,
          `flex justify-center align-middle text-center content-center animate-scroll-infinite`,
        )}
      >
        {children}
      </div>

      <div
        aria-hidden
        className={cn(
          className,
          `flex justify-center align-middle text-center content-center translate-x-full animate-scroll-infinite`,
        )}
      >
        {children}
      </div>
    </div>
  );
}
