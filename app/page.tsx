import Hero from "@/components/hero";
import WhatIsFlowerBar from "@/components/what-is-flower-bar";
import EventTypes from "@/components/event-types";
import HowItWorks from "@/components/how-it-works";
import Gallery from "@/components/gallery";
import Testimonials from "@/components/testimonials";
import Packages from "@/components/packages";
import Inquiry from "@/components/inquiry";
import Marquee from "@/components/marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <WhatIsFlowerBar />
      <EventTypes />
      <HowItWorks />
      <Gallery />
      <Testimonials />
      <Packages />
      <Inquiry />
    </>
  );
}
