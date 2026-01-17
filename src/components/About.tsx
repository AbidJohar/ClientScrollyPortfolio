"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const stats = [
    { label: "Years Experience", value: "1" },
    { label: "Projects Completed", value: "4+" },
    { label: "On-time Delivery", value: "100%" }
];

export default function About() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    return (
        <section
            ref={containerRef}
            className="relative z-20 bg-[#121212] py-32 px-4 md:px-12 overflow-hidden"
        >
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                        About Me
                    </h2>
                    <div className="h-1 w-44 bg-gradient-to-r from-blue-500 to-purple-500" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Text Content */}
                    <div className="space-y-16 mt-10 text-xl text-white/80 leading-relaxed">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            I'm Aqeel, a Flutter Developer passionate about building intuitively
                            designed and performant mobile applications. With a strong foundation
                            in both design and engineering, I strive to create digital experiences
                            that are not only functional but also visually stunning.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            I specialize in crafting cross-platform apps that feel native,
                            leveraging the power of Flutter and Dart. My journey involves a
                            continuous exploration of new technologies and best practices to
                            deliver high-quality software solutions.
                        </motion.p>

                        {/* Stats Container */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10"
                        >
                            {stats.map((stat, index) => (
                                <div key={index}>
                                    <div className="text-3xl font-bold text-white mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-white/50 uppercase tracking-wider font-medium">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Visual / Image Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-gradient-to-br from-white/5 to-white/0 border border-white/10 relative group">
                            {/* Abstract Visual Placeholder */}
                            <div className="absolute inset-0 bg-[#0a0a0a]">
                                <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150" />
                                <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-blue-500/20 rounded-full blur-[100px] group-hover:bg-blue-500/30 transition-colors duration-700" />
                                <div className="absolute bottom-1/4 right-1/4 w-1/2 h-1/2 bg-purple-500/20 rounded-full blur-[100px] group-hover:bg-purple-500/30 transition-colors duration-700" />

                                {/* Code Snippet Decoration */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] p-6 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl">
                                    <div className="flex gap-2 mb-4">
                                        <div className="w-3 h-3 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center p-[2px]" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                        <div className="w-3 h-3 rounded-full bg-green-500/20" />
                                    </div>
                                    <div className="space-y-2 font-mono text-xs md:text-sm">
                                        <div className="text-purple-400">class <span className="text-yellow-200">Developer</span> {"{"}</div>
                                        <div className="text-white/70 pl-4">name: <span className="text-green-400">"Aqeel"</span>;</div>
                                        <div className="text-white/70 pl-4">role: <span className="text-green-400">"Flutter Expert"</span>;</div>
                                        <div className="text-white/70 pl-4">skills: [<span className="text-orange-400">"Dart"</span>, <span className="text-orange-400">"UI/UX"</span>];</div>
                                        <div className="text-blue-400 pl-4">buildAwesomeApps() {"{"}</div>
                                        <div className="text-gray-500 pl-8">// Creating magic...</div>
                                        <div className="text-blue-400 pl-4">{"}"}</div>
                                        <div className="text-purple-400">{"}"}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Box Decoration */}
                        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl -z-10 opacity-50 blur-xl" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
