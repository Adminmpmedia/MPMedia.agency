"use client";

import { useState } from "react";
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
    <div className="min-h-screen bg-[#04040a]">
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
  );
}
