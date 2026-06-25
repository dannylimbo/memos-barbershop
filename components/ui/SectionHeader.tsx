import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-12",
        align === "center" && "mx-auto max-w-2xl text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-2 font-heading text-sm font-bold uppercase tracking-[0.15em]",
            dark ? "text-accent" : "text-accent-wood",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-heading text-3xl uppercase leading-tight tracking-tight md:text-4xl lg:text-5xl",
          dark ? "text-on-dark" : "text-foreground",
        )}
      >
        {title}
      </h2>
      <div
        className={cn("section-divider mt-5", align === "center" && "mx-auto")}
      />
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed md:text-lg",
            dark ? "text-cream/85" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
