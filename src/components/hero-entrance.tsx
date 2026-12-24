"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroEntrance() {
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from("[data-hero-animate]", {
        opacity: 0,
        y: 20,
        duration: 0.72,
        ease: "power3.out",
        stagger: 0.11,
        clearProps: "all",
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  return null;
}
