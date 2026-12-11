"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link";
  size?: "sm" | "md" | "lg" | "xl" | "icon";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  asChild?: boolean;
}

const buttonStyles = {
  base: "inline-flex items-center justify-center font-medium transition-all duration-200 ease-out rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  variants: {
    primary: "bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 shadow-elevation-2 hover:shadow-elevation-3",
    secondary: "bg-surface-secondary text-on-surface hover:bg-surface-highlight active:bg-border dark:bg-surface-highlight dark:text-on-surface dark:hover:bg-border dark:active:bg-border-strong",
    outline: "border-2 border-border bg-transparent hover:bg-surface-secondary active:bg-surface-highlight dark:border-border-strong dark:hover:bg-surface-highlight dark:active:bg-border",
    ghost: "bg-transparent hover:bg-surface-secondary active:bg-surface-highlight dark:hover:bg-surface-highlight dark:active:bg-border",
    destructive: "bg-error text-white hover:bg-red-700 active:bg-red-800 shadow-elevation-2 hover:shadow-elevation-3",
    link: "bg-transparent text-primary-600 hover:text-primary-700 underline-offset-2 hover:underline dark:text-primary-400 dark:hover:text-primary-300",
  },
  sizes: {
    sm: "px-3 py-1.5 text-label-lg gap-1.5",
    md: "px-4 py-2 text-body-md gap-2",
    lg: "px-6 py-3 text-body-lg gap-2",
    xl: "px-8 py-4 text-heading-sm gap-3",
    icon: "p-2",
  },
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      children,
      asChild,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        className={cn(
          buttonStyles.base,
          buttonStyles.variants[variant],
          buttonStyles.sizes[size],
          fullWidth && "w-full",
          className
        )}
        disabled={isDisabled}
        aria-busy={isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span className="sr-only">Loading...</span>
          </>
        ) : (
          <>
            {leftIcon && <span className="flex-shrink-0" aria-hidden="true">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="flex-shrink-0" aria-hidden="true">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";