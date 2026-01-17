"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const skills = [
    {
        name: "Flutter",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
        color: "#02569B",
    },
    {
        name: "Dart",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
        color: "#0175C2",
    },
    {
        name: "Firebase",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
        color: "#FFCA28",
    },
    {
        name: "Android",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
        color: "#3DDC84",
    },
    {
        name: "iOS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
        invert: true, // Apple logo is black, needs inversion on dark bg
        color: "#A2AAAD",
    },
    {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
        color: "#F05032",
    },
    {
        name: "Figma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
        color: "#F24E1E",
    },
];

// Duplicate skills to create seamless loop
const marqueeSkills = [...skills, ...skills, ...skills];

export default function Skills() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    return (
        <section
            ref={containerRef}
            className="relative z-20 bg-[#121212] py-24 overflow-hidden"
        >
            {/* Background Ambience */}
            <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-4 md:px-12 mb-16 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                        My Tech Stack
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6" />
                    <p className="text-lg text-white/60 max-w-2xl mx-auto">
                        Specialized in building high-performance mobile applications using
                        Flutter and powering them with robust Firebase backends.
                    </p>
                </motion.div>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full overflow-hidden py-10">
                {/* Gradient Masks for fading edges */}
                <div className="absolute top-0 left-0 h-full w-24 md:w-48 bg-gradient-to-r from-[#121212] to-transparent z-20 pointer-events-none" />
                <div className="absolute top-0 right-0 h-full w-24 md:w-48 bg-gradient-to-l from-[#121212] to-transparent z-20 pointer-events-none" />

                <div className="flex">
                    <motion.div
                        className="flex gap-8 md:gap-16 px-8"
                        animate={{
                            x: ["0%", "-50%"],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 25,
                                ease: "linear",
                            },
                        }}
                    >
                        {marqueeSkills.map((skill, index) => (
                            <div
                                key={index}
                                className="relative flex-shrink-0 group cursor-default"
                            >
                                {/* Glass Card */}
                                <div className="w-28 h-28 md:w-40 md:h-40 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex flex-col items-center justify-center p-6 transition-all duration-300 group-hover:bg-white/10 group-hover:border-white/20 group-hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                                    <div className="relative w-12 h-12 md:w-16 md:h-16 mb-4">
                                        <img
                                            src={skill.icon}
                                            alt={skill.name}
                                            className={`w-full h-full object-contain drop-shadow-lg ${skill.invert ? "invert opacity-80" : ""
                                                }`}
                                        />
                                    </div>
                                    <span className="text-sm md:text-base font-medium text-white/80 group-hover:text-white transition-colors">
                                        {skill.name}
                                    </span>
                                </div>

                                {/* Hover Glow Effect */}
                                <div
                                    className="absolute inset-0 -z-10 rounded-3xl opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-300"
                                    style={{ backgroundColor: skill.color }}
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
