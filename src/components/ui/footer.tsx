"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          {
            y: 150,
            opacity: 0,
            rotateX: 45,
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.8,
            ease: "expo.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 95%",
              end: "bottom bottom",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-black text-white pt-24 pb-8 overflow-hidden flex flex-col items-center border-t border-white/5"
      style={{ perspective: "1000px" }}
    >
      {/* Top Meta Info */}
      <div className="w-full max-w-7xl px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 mb-20 z-20">
        <div className="flex items-center gap-2 text-[10px] md:text-[11px] text-neutral-500 uppercase tracking-[0.3em] font-semibold">
          <span>© 2026 Present. Built with</span>
          <Heart className="w-3 h-3 text-red-600 fill-red-600 animate-pulse" />
          <span>in India.</span>
        </div>
        
        {/* Minimal Social/Nav (Optional, keeping it clean as per user's 'not copy paste' request) */}
        <div className="flex gap-8 text-[10px] md:text-[11px] text-neutral-600 uppercase tracking-widest font-bold">
          <a href="#" className="hover:text-white transition-colors duration-300">Privacy</a>
          <a href="#" className="hover:text-white transition-colors duration-300">Terms</a>
        </div>
      </div>

      {/* Hero Branding Section */}
      <div className="w-full flex justify-center items-center select-none pointer-events-none z-10">
        <h2
          ref={textRef}
          className="text-[18vw] leading-[0.75] font-black tracking-tighter uppercase will-change-transform"
          style={{
            background: "linear-gradient(to bottom, #FFFFFF 30%, #404040 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
          }}
        >
          Present
        </h2>
      </div>

      {/* Footer Bottom Blur/Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-20 pointer-events-none" />
    </footer>
  );
};
