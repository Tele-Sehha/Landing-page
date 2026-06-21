"use client";

import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Architecture from "@/components/Architecture";
import RuleEngine from "@/components/RuleEngine";
import TechStack from "@/components/TechStack";
import Team from "@/components/Team";
import Footer from "@/components/Footer";

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <main className="min-h-screen" style={{ background: "#0F172A" }}>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Architecture />
      <RuleEngine />
      <TechStack />
      <Team />
      <Footer />
    </main>
  );
}
