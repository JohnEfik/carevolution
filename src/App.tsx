import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { WhoWeAre } from "@/components/site/WhoWeAre";
import { Commitment } from "@/components/site/Commitment";
import { VisionMission } from "@/components/site/VisionMission";
import { Values } from "@/components/site/Values";
import { Residence } from "@/components/site/Residence";
import { Approach } from "@/components/site/Approach";
import { People } from "@/components/site/People";
import { Community } from "@/components/site/Community";
import { Stories } from "@/components/site/Stories";
import { Partnerships } from "@/components/site/Partnerships";
import { Contact } from "@/components/site/Contact";
import { ClosingCommitment } from "@/components/site/ClosingCommitment";
import { Footer } from "@/components/site/Footer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Motion only when the visitor hasn't asked for reduced motion; content is fully visible otherwise.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-fade]", { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.12, delay: 0.5, ease: "power3.out" });
        gsap.from("[data-hero-card]", { autoAlpha: 0, y: 32, duration: 0.9, delay: 0.9, ease: "power3.out" });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 40,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
          gsap.from(group.children, {
            autoAlpha: 0,
            y: 28,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <Header />
      <main id="main">
        <Hero />
        <Commitment />
        <WhoWeAre />
        <VisionMission />
        <Values />
        <Residence />
        <Approach />
        <People />
        <Community />
        <Stories />
        <Partnerships />
        <Contact />
        <ClosingCommitment />
      </main>
      <Footer />
    </div>
  );
}
