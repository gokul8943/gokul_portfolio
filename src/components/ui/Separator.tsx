import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "dashed" | "gradient";
  size?: "sm" | "md" | "lg";
}

const separatorStyles = {
  base: "border-0 bg-border dark:bg-border",
  orientations: {
    horizontal: "w-full",
    vertical: "h-full",
  },
  variants: {
    default: "",
    dashed: "border-t-2 border-dashed",
    gradient: "bg-gradient-to-r from-transparent via-primary-500 to-transparent",
  },
  sizes: {
    sm: "horizontal:h-px vertical:w-px",
    md: "horizontal:h-1 vertical:w-1",
    lg: "horizontal:h-2 vertical:w-2",
  },
};

export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, orientation = "horizontal", variant = "default", size = "md", ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={cn(
          separatorStyles.base,
          separatorStyles.orientations[orientation],
          separatorStyles.variants[variant],
          separatorStyles.sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Separator.displayName = "Separator";

export interface SectionDividerProps extends HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export const SectionDivider = forwardRef<HTMLDivElement, SectionDividerProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-4 w-full", className)}
        {...props}
      >
        <Separator variant="default" size="md" className="flex-1" />
        {children && (
          <span className="flex-shrink-0 px-4 text-label-sm font-medium text-on-surface-muted">
            {children}
          </span>
        )}
        <Separator variant="default" size="md" className="flex-1" />
      </div>
    );
  }
);

SectionDivider.displayName = "SectionDivider";