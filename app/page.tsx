"use client";
import CookieConsent from "@/components/blocks/cookie-consent";

import MeetOurTeam from "@/components/sections/meetteam";
import AboutUs from "@/components/sections/aboutus";
import HeroSection from "@/components/sections/herosection";
import Offices from "@/components/sections/ourOffices";
import PracticeAreas from "@/components/sections/PracticeAreas";

export default function Home() {
  return (
    <div className="h-full w-full flex flex-col justify-center">
      <CookieConsent
        demo={true}
        variant="default"
      />
      <HeroSection />
      <AboutUs />
      <MeetOurTeam />
      <PracticeAreas />
      <Offices />
    </div>
  );
}
