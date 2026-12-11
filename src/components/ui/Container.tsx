import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

const containerSizes = {
  sm: "max-w-[40rem]",      // 640px
  md: "max-w-[48rem]",      // 768px
  lg: "max-w-[64rem]",      // 1024px
  xl: "max-w-[80rem]",      // 1280px (matches --container-max)
  "2xl": "max-w-[96rem]",   // 1536px
  full: "max-w-full",
};

const containerPadding = {
  none: "px-0",
  sm: "px-4 sm:px-6",
  md: "px-6 sm:px-8 lg:px-10",
  lg: "px-8 sm:px-12 lg:px-16",
  xl: "px-10 sm:px-16 lg:px-20",
};

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = "xl", padding = "md", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "mx-auto w-full",
          containerSizes[size],
          containerPadding[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Container.displayName = "Container";