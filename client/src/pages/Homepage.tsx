import { useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import JoinSection from "@/components/JoinSection";
import SignalMarquee from "@/components/home/SignalMarquee";
import Manifesto from "@/components/home/Manifesto";
import CapabilityMap from "@/components/home/CapabilityMap";
import DeepTechLab from "@/components/home/DeepTechLab";
import ResearchTrack from "@/components/home/ResearchTrack";
import ShippedWork from "@/components/home/ShippedWork";
import FinalCta from "@/components/home/FinalCta";
import "@/components/home/home.css";

export default function Homepage() {
  // Adds .is-visible to [data-reveal] elements as they scroll into view.
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=JetBrains+Mono:wght@400;500&display=swap');
      `}</style>

      {/* Hero slider: unchanged. The sections below scroll over it. */}
      <HeroSection />

      <div className="lw-home relative bg-white text-slate-900">
        <SignalMarquee />
        <Manifesto />
        <CapabilityMap />
        <DeepTechLab />
        <ResearchTrack />
        <ShippedWork />
        <JoinSection />
        <FinalCta />
      </div>
    </>
  );
}
