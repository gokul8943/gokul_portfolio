import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Container, ContainerProps } from "./Container";

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  children: React.ReactNode;
  variant?: "default" | "muted" | "primary" | "dark";
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  container?: ContainerProps | false;
  containerSize?: ContainerProps["size"];
  containerPadding?: ContainerProps["padding"];
  id?: string;
  className?: string;
}

const sectionStyles = {
  base: "w-full",
  variants: {
    default: "bg-surface text-on-surface",
    muted: "bg-surface-secondary text-on-surface",
    primary: "bg-primary-600 text-white",
    dark: "bg-[var(--color-surface)] text-on-surface border-t border-border dark:border-border",
  },
  sizes: {
    sm: "py-section-sm",
    md: "py-section-md",
    lg: "py-section-lg",
    xl: "py-section-xl",
    "2xl": "py-section-2xl",
  },
};

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      className,
      variant = "default",
      size = "lg",
      container,
      containerSize = "xl",
      containerPadding = "md",
      id,
      children,
      ...props
    },
    ref
  ) => {
    const effectiveContainerSize = containerSize ?? "xl";
    const content = (
      <section
        ref={ref}
        id={id}
        className={cn(
          sectionStyles.base,
          sectionStyles.variants[variant],
          sectionStyles.sizes[size],
          className
        )}
        {...props}
      >
        {container !== false ? (
          <Container size={effectiveContainerSize} padding={containerPadding} {...(container || {})}>
            {children}
          </Container>
        ) : (
          children
        )}
      </section>
    );

    return content;
  }
);

Section.displayName = "Section";

export interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  badge?: React.ReactNode;
  action?: React.ReactNode;
}

export const SectionHeader = forwardRef<HTMLDivElement, SectionHeaderProps>(
  ({ className, title, description, align = "left", badge, action, children, ...props }, ref) => {
    const alignClasses = {
      left: "items-start text-left",
      center: "items-center text-center",
      right: "items-end text-right",
    };

    return (
      <div
        ref={ref}
        className={cn("w-full mb-12 lg:mb-16 flex flex-col gap-4", alignClasses[align], className)}
        {...props}
      >
        {badge && (
          <div className={cn("flex", align === 'center' && 'justify-center', align === 'right' && 'justify-end')}>
            {badge}
          </div>
        )}
        <div className={cn("flex flex-col gap-2 w-full", align === 'center' && 'items-center', align === 'right' && 'items-end')}>
          <h2 className="text-heading-xl font-extrabold tracking-tight text-on-surface">
            {title}
          </h2>
          {description && (
            <p className="text-body-xl text-on-surface-muted max-w-2xl mx-auto lg:mx-0">
              {description}
            </p>
          )}
        </div>
        {action && (
          <div className={cn("mt-4 flex", align === 'center' && 'justify-center', align === 'right' && 'justify-end')}>
            {action}
          </div>
        )}
        {children}
      </div>
    );
  }
);

SectionHeader.displayName = "SectionHeader";