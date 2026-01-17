import React from "react";
import { experiences } from "@/data/experience";

export default function Experience() {

    return (
        <section className="relative z-20 bg-[#121212] py-24 px-4 md:px-12">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-bold text-white mb-20 tracking-tight">
                    Experience
                </h2>

                <div className="space-y-16 border-l-2 border-white/10 ml-3 md:ml-0 md:pl-0">
                    {experiences.map((exp, index) => (
                        <div key={index} className="relative pl-8 md:pl-0">
                            {/* Timeline dot for mobile, invisible on desktop if we go with a different layout, 
                  but let's keep it simple and consistent for now. 
                  Actually, let's do a proper responsive timeline. */}

                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                                {/* Timeline Marker (Desktop) */}
                                <div className="hidden md:flex md:col-span-1 justify-center relative">
                                    <div className="h-full w-px bg-white/10 absolute top-0 left-1/2 -translate-x-1/2" />
                                    <div className="w-4 h-4 rounded-full bg-blue-500 relative z-10 mt-2 box-content border-4 border-[#121212]" />
                                </div>

                                {/* Mobile Marker */}
                                <div className="absolute left-[-5px] top-2 w-3 h-3 rounded-full bg-blue-500 md:hidden box-content border-2 border-[#121212]" />

                                {/* Period */}
                                <div className="md:col-span-3 text-white/50 font-mono text-sm pt-2">
                                    {exp.period}
                                </div>

                                {/* Content */}
                                <div className="md:col-span-8 bg-white/5 p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                        <h3 className="text-2xl font-bold text-white">
                                            {exp.role}
                                        </h3>
                                        <span className="text-blue-400 font-medium">
                                            {exp.company.split('\n').map((line, i) => (
                                                <span key={i}>
                                                    {line}
                                                    <br />
                                                </span>
                                            ))}
                                        </span>
                                    </div>

                                    <p className="text-white/70 mb-6 leading-relaxed">
                                        {exp.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {exp.skills.map((skill, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/80"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
