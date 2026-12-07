import { MapPin, Users } from "lucide-react";
import SplitText from "@/components/SplitText";
import { Illustration } from "./Illustration";
import { CtaLink } from "./CtaLink";
import { Eyebrow } from "./Eyebrow";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-beige">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-10 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="lg:col-span-7 lg:pt-8">
          <div data-hero-fade>
            <Eyebrow>CareVolution Healthcare Inc.</Eyebrow>
          </div>
          <SplitText
            tag="h1"
            text="Care That Sees the Person. Support That Helps People Flourish."
            splitType="words"
            effect="rise"
            trigger="load"
            delay={60}
            duration={0.9}
            textAlign="left"
            className="mt-6 block font-heading text-[2.6rem] font-bold leading-[1.04] text-sanctuary sm:text-6xl lg:text-[4.6rem]"
          />
          <div data-hero-fade className="mt-8 max-w-xl space-y-4 text-lg text-ink/85">
            <p>
              At CareVolution, we believe every person deserves to be seen, heard, respected, and supported to live a
              life that is meaningful to them.
            </p>
            <p className="text-base text-muted-foreground">
              Care is more than completing tasks or meeting basic needs. It starts with listening and understanding the
              person. Good care protects dignity, respects choices, builds on strengths, and supports people to do as
              much as they can for themselves.
            </p>
          </div>
          <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
            <CtaLink href="#contact">Let&rsquo;s Connect</CtaLink>
            <CtaLink href="#residence" variant="secondary">
              Our Children&rsquo;s Residence
            </CtaLink>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="absolute -right-24 top-10 hidden h-[30rem] w-[30rem] rounded-full bg-sand lg:block" aria-hidden />
          <Illustration
            name="hero"
            shape="arch"
            tint="sage"
            priority
            className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none"
          />
          <div
            data-hero-card
            className="relative -mt-10 ml-auto mr-2 w-fit max-w-[19rem] rounded-3xl bg-white p-5 shadow-[0_18px_40px_-20px_rgba(20,40,74,0.35)] sm:mr-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-growth">Our first home</p>
            <p className="mt-1 font-heading text-xl font-bold leading-snug text-ink">
              CareVolution Children&rsquo;s Residence
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-ink/80">
              <li className="flex items-center gap-2">
                <Users className="size-4 shrink-0 text-sanctuary" aria-hidden /> Children and youth aged 0&ndash;17
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-sanctuary" aria-hidden /> Belleville, Ontario
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-y border-border bg-cream">
        <p className="mx-auto max-w-7xl px-5 py-6 font-heading text-xl italic text-sanctuary sm:px-8 sm:text-2xl">
          &ldquo;Care should keep evolving. Our commitment is to make it more compassionate, respectful, and
          meaningful.&rdquo;
        </p>
      </div>
    </section>
  );
}
