"use client";

import { useRef } from "react";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Skills from "@/components/Skills";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <main className="relative min-h-screen bg-[#121212] text-white">
      {/* 
        Scroll Container 
        Height = 800vh to ensure long scroll for the animation.
      */}
      <div ref={scrollRef} className="relative h-[800vh]">
        <ScrollyCanvas numFrames={120} scrollRef={scrollRef} />
        <Overlay scrollRef={scrollRef} />
      </div>

      {/* Content after the scroll sequence */}
      <div className="relative z-20 bg-[#121212]">
        <About />
        <Skills />
        <Experience />
        <Projects />

        <footer className="py-12 text-center text-white/40">
          <p>© 2026 Portfolio. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
