import React from "react";
import HeroSection from "./HeroSection";
import FetureProducts from "./FetureProducts";
import HowItWork from "./HowItWork";
import Testimonials from "./Testimonials";
import WhyUs from "./WhyUs";
import CTA from "./CTA";

export default function Landing() {
  return (
    <main className="flex-1 flex flex-col  w-full ">
      <HeroSection />
      <HowItWork />
      <FetureProducts />
      <WhyUs />
      <Testimonials />
      <CTA />
    </main>
  );
}
