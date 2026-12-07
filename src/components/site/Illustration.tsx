import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { illustrations, type IllustrationKey } from "@/content/illustrations";

interface IllustrationProps {
  name: IllustrationKey;
  className?: string;
  /** Shape of the frame. */
  shape?: "arch" | "round" | "soft";
  /** Background tint behind the artwork. */
  tint?: "sage" | "sand" | "cream" | "white";
  priority?: boolean;
}

const tints = {
  sage: "bg-sage-soft",
  sand: "bg-sand",
  cream: "bg-cream",
  white: "bg-white",
};

const shapes = {
  arch: "arch",
  round: "rounded-full",
  soft: "rounded-[2rem]",
};

/** Keeps the artwork inside each frame shape: low in the arch, centred in the circle. */
const artFit = {
  arch: "object-contain object-bottom px-[8%] pb-[16%] pt-[28%]",
  round: "object-contain p-[16%]",
  soft: "object-contain p-[9%]",
};

export function Illustration({ name, className, shape = "soft", tint = "sage", priority }: IllustrationProps) {
  const slot = illustrations[name];

  return (
    <figure className={cn("relative overflow-hidden", shapes[shape], tints[tint], className)}>
      {slot.src ? (
        <img
          src={slot.src}
          alt={slot.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn("h-full w-full", artFit[shape])}
        />
      ) : (
        <div
          role="img"
          aria-label={slot.alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 border-2 border-dashed border-sage/60 p-8 text-center"
          style={{ borderRadius: "inherit" }}
        >
          <Sparkles className="size-7 text-sage" aria-hidden />
          <p className="max-w-[16rem] text-xs font-semibold uppercase tracking-[0.14em] text-ink/70">
            Illustration slot: {name}
          </p>
          <p className="max-w-[18rem] text-sm text-ink/70">{slot.brief}</p>
        </div>
      )}
    </figure>
  );
}
