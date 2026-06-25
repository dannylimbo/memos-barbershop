import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "dark" | "green";
type ButtonSize = "default" | "sm" | "lg";

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  onDark?: boolean;
  href?: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white border-2 border-accent hover:bg-accent-hover hover:border-accent-hover",
  secondary:
    "bg-transparent text-accent border-2 border-accent hover:bg-accent hover:text-white",
  ghost: "bg-transparent text-muted hover:text-foreground hover:bg-surface border-2 border-transparent",
  dark: "bg-surface-darker text-white border-2 border-surface-darker hover:opacity-90",
  green:
    "bg-accent-green text-white border-2 border-accent-green hover:opacity-90",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs min-h-[44px]",
  default: "px-8 py-4 text-sm min-h-[44px]",
  lg: "px-[34px] py-4 text-sm min-h-[48px]",
};

export function Button({
  variant = "primary",
  size = "default",
  onDark,
  href,
  external,
  className,
  children,
  onClick,
  type = "button",
  disabled,
}: ButtonProps) {
  const classes = cn(
    "font-heading inline-flex items-center justify-center gap-2 rounded-none font-extrabold uppercase tracking-wide transition-all hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
    variantStyles[variant],
    onDark &&
      variant === "secondary" &&
      "border-cream text-cream hover:bg-cream hover:text-surface-darker",
    sizeStyles[size],
    className,
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          className={classes}
          onClick={onClick}
          {...(external || href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
