import { cn } from "@/lib/utils";
import heart from "@/assets/brand/carevolution-icon.svg";

export function Eyebrow({ children, className, light }: { children: React.ReactNode; className?: string; light?: boolean }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.16em]",
        light ? "text-white/85" : "text-growth",
        className,
      )}
    >
      <img src={heart} alt="" aria-hidden className="h-5 w-auto" />
      {children}
    </p>
  );
}
