import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "success" | "warning" | "error" | "outline" | "amber" | "ghost";
  size?: "sm" | "md" | "lg";
  dot?: boolean;
}

const badgeStyles = {
  base: "inline-flex items-center gap-1.5 font-medium rounded-full transition-colors",
  variants: {
    default: "bg-surface-highlight text-on-surface dark:bg-surface-highlight dark:text-on-surface",
    primary: "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300",
    success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    error: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    outline: "bg-transparent border border-border text-on-surface dark:border-border-strong dark:text-on-surface",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    ghost: "bg-surface-highlight text-on-surface-muted dark:bg-surface-highlight dark:text-on-surface-muted",
  },
  sizes: {
    sm: "px-2 py-0.5 text-caption gap-1",
    md: "px-2.5 py-1 text-label-sm gap-1.5",
    lg: "px-3 py-1.5 text-label-md gap-2",
  },
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", size = "md", dot = false, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          badgeStyles.base,
          badgeStyles.variants[variant],
          badgeStyles.sizes[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full flex-shrink-0",
              variant === "default" && "bg-on-surface-muted",
              variant === "primary" && "bg-primary-500",
              variant === "success" && "bg-success",
              variant === "warning" && "bg-warning",
              variant === "error" && "bg-error",
              variant === "outline" && "bg-on-surface-muted",
              variant === "amber" && "bg-warning",
              variant === "ghost" && "bg-on-surface-muted"
            )}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";