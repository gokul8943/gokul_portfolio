import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl" | "display-xs" | "display-sm" | "display-md" | "display-lg" | "display-xl";
  weight?: "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold";
  color?: "default" | "muted" | "primary" | "foreground" | "white";
  align?: "left" | "center" | "right";
  gradient?: boolean;
}

const headingSizes = {
  // Display sizes
  "display-xs": "text-display-xs",
  "display-sm": "text-display-sm",
  "display-md": "text-display-md",
  "display-lg": "text-display-lg",
  "display-xl": "text-display-xl",
  // Heading sizes
  xs: "text-heading-xs",
  sm: "text-heading-sm",
  md: "text-heading-md",
  lg: "text-heading-lg",
  xl: "text-heading-xl",
  "2xl": "text-heading-xl",
  "3xl": "text-heading-xl",
  "4xl": "text-display-sm",
  "5xl": "text-display-md",
  "6xl": "text-display-lg",
  "7xl": "text-display-xl",
};

const headingWeights = {
  light: "font-light",
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
};

const headingColors = {
  default: "text-on-surface",
  muted: "text-on-surface-muted",
  primary: "text-primary-600 dark:text-primary-400",
  foreground: "text-foreground",
  white: "text-white",
};

const headingAligns = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      className,
      as: Component = "h2",
      size = "xl",
      weight = "bold",
      color = "default",
      align = "left",
      gradient = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(
          "tracking-tight font-heading",
          headingSizes[size],
          headingWeights[weight],
          headingColors[color],
          headingAligns[align],
          gradient && "text-gradient bg-clip-text text-transparent",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Heading.displayName = "Heading";

export interface TextProps extends Omit<HTMLAttributes<HTMLParagraphElement>, "color"> {
  size?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "caption" | "label-sm" | "label-md" | "label-lg" | "body-xs" | "body-sm" | "body-md" | "body-lg" | "body-xl";
  weight?: "light" | "normal" | "medium" | "semibold" | "bold";
  color?: "default" | "muted" | "primary" | "foreground" | "success" | "warning" | "error" | "white";
  align?: "left" | "center" | "right" | "justify";
  lead?: boolean;
  muted?: boolean;
}

const textSizes = {
  caption: "text-caption",
  "label-sm": "text-label-sm",
  "label-md": "text-label-md",
  "label-lg": "text-label-lg",
  "body-xs": "text-body-xs",
  "body-sm": "text-body-sm",
  "body-md": "text-body-md",
  "body-lg": "text-body-lg",
  "body-xl": "text-body-xl",
  xs: "text-body-sm",
  sm: "text-body-sm",
  base: "text-body-md",
  md: "text-body-md",
  lg: "text-body-lg",
  xl: "text-body-xl",
  "2xl": "text-body-xl",
};

const textWeights = {
  light: "font-light",
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

const textColors = {
  default: "text-on-surface",
  muted: "text-on-surface-muted",
  primary: "text-primary-600 dark:text-primary-400",
  foreground: "text-foreground",
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
  white: "text-white",
};

const textAligns = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
  justify: "text-justify",
};

export const BodyText = forwardRef<HTMLParagraphElement, TextProps>(
  (
    {
      className,
      size = "base",
      weight = "normal",
      color = "default",
      align = "left",
      lead = false,
      muted = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <p
        ref={ref}
        className={cn(
          "font-body",
          textSizes[size],
          textWeights[weight],
          muted ? textColors.muted : textColors[color],
          textAligns[align],
          lead && "text-body-xl leading-relaxed",
          className
        )}
        {...props}
      >
        {children}
      </p>
    );
  }
);

BodyText.displayName = "BodyText";

export interface LinkProps extends Omit<HTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: "default" | "underline" | "arrow" | "ghost";
  size?: "sm" | "md" | "lg";
  external?: boolean;
}

const linkStyles = {
  base: "inline-flex items-center gap-1.5 font-medium transition-colors",
  variants: {
    default: "text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
    underline: "text-primary-600 underline-offset-2 hover:underline dark:text-primary-400",
    arrow: "text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
    ghost: "text-on-surface-muted hover:text-on-surface dark:text-on-surface-muted dark:hover:text-on-surface",
  },
  sizes: {
    sm: "text-label-md",
    md: "text-body-md",
    lg: "text-body-lg",
  },
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      external = false,
      children,
      href,
      ...props
    },
    ref
  ) => {
    const isExternal = external || (href && href.startsWith("http"));

    return (
      <a
        ref={ref}
        href={href}
        className={cn(
          linkStyles.base,
          linkStyles.variants[variant],
          linkStyles.sizes[size],
          className
        )}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        aria-label={isExternal ? `${children} (opens in new tab)` : undefined}
        {...props}
      >
        {children}
        {variant === "arrow" && (
          <svg
            className="w-4 h-4 flex-shrink-0 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        )}
        {isExternal && variant !== "arrow" && (
          <svg
            className="w-3.5 h-3.5 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        )}
      </a>
    );
  }
);

Link.displayName = "Link";

export interface CodeProps extends HTMLAttributes<HTMLElement> {
  inline?: boolean;
  language?: string;
}

export const Code = forwardRef<HTMLPreElement, CodeProps>(
  ({ className, inline = false, children, ...props }, ref) => {
    if (inline) {
      return (
        <code
          className={cn(
            "relative rounded bg-surface-highlight px-1.5 py-0.5 font-mono text-body-sm text-on-surface dark:bg-surface-highlight dark:text-on-surface",
            className
          )}
          {...props}
        >
          {children}
        </code>
      );
    }

    return (
      <pre
        ref={ref}
        className={cn(
          "relative rounded-xl bg-surface p-6 overflow-x-auto text-on-surface font-mono text-body-sm leading-relaxed border border-border dark:bg-surface dark:text-on-surface dark:border-border",
          className
        )}
        {...props}
      >
        <code>{children}</code>
      </pre>
    );
  }
);

Code.displayName = "Code";

export interface BlockquoteProps extends HTMLAttributes<HTMLQuoteElement> {
  cite?: string;
}

export const Blockquote = forwardRef<HTMLQuoteElement, BlockquoteProps>(
  ({ className, cite, children, ...props }, ref) => {
    return (
      <blockquote
        ref={ref}
        className={cn(
          "relative pl-6 border-l-4 border-primary-500 italic text-on-surface-muted",
          className
        )}
        {...props}
      >
        <p className="mb-2">{children}</p>
        {cite && (
          <footer className="not-italic text-body-sm text-on-surface-muted">
            <cite>{cite}</cite>
          </footer>
        )}
      </blockquote>
    );
  }
);

Blockquote.displayName = "Blockquote";