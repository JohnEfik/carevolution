import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import wordmark from "@/assets/brand/carevolution-wordmark.svg";

const NAV = [
  { href: "#who-we-are", label: "Who We Are" },
  { href: "#residence", label: "Residence" },
  { href: "#approach", label: "Our Approach" },
  { href: "#values", label: "Values" },
  { href: "#people", label: "Careers" },
  { href: "#community", label: "Community" },
  { href: "#partnerships", label: "Partnerships" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow] duration-300",
        scrolled || open ? "bg-beige/95 shadow-[0_1px_0_var(--color-border)] backdrop-blur-sm" : "bg-beige",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-sanctuary focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="shrink-0" aria-label="CareVolution Residence, back to top">
          <img src={wordmark} alt="CareVolution Residence" className="h-10 w-auto sm:h-12" width={178} height={48} />
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="whitespace-nowrap rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-ink/80 transition-colors hover:bg-sand hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-maple px-5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-maple-deep sm:inline-flex"
          >
            Let&rsquo;s Connect
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={cn("border-t border-border bg-beige px-5 pb-6 xl:hidden", open ? "block" : "hidden")}
      >
        <ul className="flex flex-col pt-2">
          {[...NAV, { href: "#contact", label: "Contact" }].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3.5 text-lg font-medium text-ink hover:bg-sand"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
