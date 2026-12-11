"use client";

import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, HTMLAttributes, useId } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const inputStyles = {
  base: "w-full rounded-xl bg-surface border border-border px-4 py-3 text-on-surface placeholder:text-on-surface-muted transition-all duration-200 dark:bg-surface dark:border-border dark:text-on-surface dark:placeholder:text-on-surface-muted",
  states: {
    default: "hover:border-border-strong dark:hover:border-border-strong",
    focus: "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent",
    error: "border-error focus:ring-error focus:border-error",
    disabled: "opacity-50 cursor-not-allowed",
  },
  withIcon: {
    left: "pl-11",
    right: "pr-11",
  },
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      fullWidth = true,
      id,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

    return (
      <div className={cn("w-full", fullWidth && "w-full", className)}>
        {label && (
          <label
            htmlFor={inputId}
            className="mb-2 block text-label-md font-medium text-on-surface"
          >
            {label}
            {required && <span className="text-error ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div
              className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-muted dark:text-on-surface-muted pointer-events-none"
              aria-hidden="true"
            >
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              inputStyles.base,
              inputStyles.states.default,
              inputStyles.states.focus,
              disabled && inputStyles.states.disabled,
              error && inputStyles.states.error,
              leftIcon && inputStyles.withIcon.left,
              rightIcon && inputStyles.withIcon.right
            )}
            disabled={disabled}
            required={required}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={describedBy}
            {...props}
          />
          {rightIcon && (
            <div
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-muted dark:text-on-surface-muted pointer-events-none"
              aria-hidden="true"
            >
              {rightIcon}
            </div>
          )}
          {error && (
            <p id={errorId} className="mt-1.5 text-label-sm text-error" role="alert">
              {error}
            </p>
          )}
          {hint && !error && (
            <p id={hintId} className="mt-1.5 text-label-sm text-on-surface-muted">
              {hint}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Input.displayName = "Input";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  fullWidth?: boolean;
  minRows?: number;
  maxRows?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      hint,
      fullWidth = true,
      minRows = 4,
      maxRows,
      id,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const textareaId = id || generatedId;
    const errorId = error ? `${textareaId}-error` : undefined;
    const hintId = hint ? `${textareaId}-hint` : undefined;
    const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

    return (
      <div className={cn("w-full", fullWidth && "w-full", className)}>
        {label && (
          <label
            htmlFor={textareaId}
            className="mb-2 block text-label-md font-medium text-on-surface"
          >
            {label}
            {required && <span className="text-error ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <div className="relative">
          <textarea
            ref={ref}
            id={textareaId}
            className={cn(
              inputStyles.base,
              inputStyles.states.default,
              inputStyles.states.focus,
              disabled && inputStyles.states.disabled,
              error && inputStyles.states.error,
              "resize-y min-h-[100px]"
            )}
            disabled={disabled}
            required={required}
            rows={minRows}
            style={maxRows ? { maxHeight: `${maxRows * 2.5}rem` } : undefined}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={describedBy}
            {...props}
          />
          {error && (
            <p id={errorId} className="mt-1.5 text-label-sm text-error" role="alert">
              {error}
            </p>
          )}
          {hint && !error && (
            <p id={hintId} className="mt-1.5 text-label-sm text-on-surface-muted">
              {hint}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export interface LabelProps extends Omit<HTMLAttributes<HTMLLabelElement>, "children"> {
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, required, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn("block text-label-md font-medium text-on-surface", className)}
        {...props}
      >
        {children}
        {required && <span className="text-error ml-1" aria-hidden="true">*</span>}
      </label>
    );
  }
);

Label.displayName = "Label";