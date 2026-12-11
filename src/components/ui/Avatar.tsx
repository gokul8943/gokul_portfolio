import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/utils";

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  shape?: "circle" | "square";
  fallback?: React.ReactNode;
}

const avatarSizes = {
  xs: "w-6 h-6 text-caption",
  sm: "w-8 h-8 text-label-sm",
  md: "w-10 h-10 text-body-sm",
  lg: "w-12 h-12 text-body-md",
  xl: "w-16 h-16 text-body-lg",
  "2xl": "w-24 h-24 text-heading-sm",
};

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, name, size = "md", shape = "circle", fallback, ...props }, ref) => {
    const showFallback = !src || fallback;

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center overflow-hidden bg-surface-highlight text-on-surface-muted",
          avatarSizes[size],
          shape === "circle" ? "rounded-full" : "rounded-xl",
          className
        )}
        {...props}
      >
        {showFallback ? (
          fallback || (name ? (
            <span className="font-medium" aria-hidden="true">
              {getInitials(name)}
            </span>
          ) : (
            <svg
              className="text-on-surface-muted"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ))
        ) : (
          <img
            src={src}
            alt={alt || name || "Avatar"}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  max?: number;
  size?: AvatarProps["size"];
  children: React.ReactNode;
}

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, max = 5, size = "md", children, ...props }, ref) => {
    const childrenArray = Array.isArray(children) ? children : [children];
    const visibleChildren = childrenArray.slice(0, max);
    const remainingCount = childrenArray.length - max;

    return (
      <div
        ref={ref}
        className={cn("flex -space-x-3", className)}
        {...props}
      >
        {visibleChildren.map((child, index) => (
          <div key={index} className="relative z-10" style={{ zIndex: max - index }}>
            {child}
          </div>
        ))}
        {remainingCount > 0 && (
          <div
            className={cn(
              "inline-flex items-center justify-center border-2 border-surface",
              avatarSizes[size],
              "rounded-full bg-surface-highlight text-on-surface-muted font-medium"
            )}
            aria-label={`${remainingCount} more people`}
          >
            +{remainingCount}
          </div>
        )}
      </div>
    );
  }
);

AvatarGroup.displayName = "AvatarGroup";