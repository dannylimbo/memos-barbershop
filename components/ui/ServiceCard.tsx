import {
  Award,
  CheckCircle,
  Crown,
  Handshake,
  MapPin,
  PenLine,
  Scissors,
  Sparkles,
  User,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  scissors: Scissors,
  sparkles: Sparkles,
  user: User,
  "pen-line": PenLine,
  wind: Wind,
  crown: Crown,
  "map-pin": MapPin,
  award: Award,
  handshake: Handshake,
  "check-circle": CheckCircle,
};

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  price?: string;
  className?: string;
}

export function ServiceCard({
  icon,
  title,
  description,
  price,
  className,
}: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Scissors;

  return (
    <article
      className={cn(
        "card h-full bg-white p-6 shadow-[0_14px_40px_rgba(0,0,0,0.08)] sm:p-8",
        className,
      )}
    >
      <div className="icon-badge mb-4">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <h3 className="font-heading mb-2 break-words text-lg leading-snug uppercase tracking-tight text-foreground hyphens-auto sm:text-xl">
        {title}
      </h3>
      {price && (
        <p className="font-heading mb-3 text-2xl font-black text-accent sm:text-[1.75rem]">
          {price}
        </p>
      )}
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </article>
  );
}
