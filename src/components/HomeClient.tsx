"use client";

import { useEffect, useState } from "react";
import type { Creator } from "@/lib/types";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import BrandPartnersSection from "./BrandPartnersSection";
import CreatorsSection from "./CreatorsSection";
import ServicesSection from "./ServicesSection";
import ApplicationSection from "./ApplicationSection";
import ReviewsSection from "./ReviewsSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

interface HomeClientProps {
  initialCreators: Creator[];
}

export default function HomeClient({ initialCreators }: HomeClientProps) {
  const [preselectedMode, setPreselectedMode] = useState<"brand" | "creator">("brand");
  const [preselectedNote, setPreselectedNote] = useState<string | undefined>();

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".tilt-3d, .creator-card")
    );
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      let rafId = 0;
      const onMove = (e: MouseEvent) => {
        if (rafId) cancelAnimationFrame(rafId);
        const clientX = e.clientX;
        const clientY = e.clientY;
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = (clientX - rect.left) / rect.width - 0.5;
          const y = (clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `translateY(-5px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) scale(1.012)`;
        });
      };
      const onLeave = () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transform = "";
      };
      card.addEventListener("mousemove", onMove, { passive: true });
      card.addEventListener("mouseleave", onLeave, { passive: true });
      cleanups.push(() => {
        if (rafId) cancelAnimationFrame(rafId);
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [initialCreators]);

  function scrollToForm() {
    const el = document.getElementById("apply");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  function handleEnquireCreator(creatorName: string) {
    setPreselectedMode("brand");
    setPreselectedNote(
      `Interested in collaborating with ${creatorName} for an upcoming product campaign.`
    );
    scrollToForm();
  }

  function handleSelectService(serviceName: string) {
    setPreselectedMode("brand");
    setPreselectedNote(
      `Interested in ${serviceName} for our upcoming product campaign.`
    );
    scrollToForm();
  }

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Lightweight Midnight-Indigo & Violet 3D Wallpaper */}
      <div className="aurora-wallpaper" aria-hidden="true">
        <div className="bg-perspective-grid" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <BrandPartnersSection />
          <CreatorsSection
            creators={initialCreators}
            onEnquireCreator={handleEnquireCreator}
          />
          <ServicesSection onSelectService={handleSelectService} />
          <ApplicationSection
            preselectedMode={preselectedMode}
            preselectedNote={preselectedNote}
          />
          <ReviewsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
