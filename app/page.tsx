"use client";

import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="relative">
      <ScrollUp />

      <section className="relative">
        <Hero />
      </section>
    </div>
  );
}
