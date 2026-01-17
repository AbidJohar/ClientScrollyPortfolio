import React from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import Image from "next/image";

export default function Projects() {
    // Imported from data/projects.ts


    return (
        <section className="relative z-20 bg-[#121212] py-32 px-4 md:px-12">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-bold text-white mb-20 tracking-tight">
                    My Projects
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <Link
                            key={index}
                            href={`/projects/${project.id}`}
                            className="group relative h-96 rounded-2xl overflow-hidden backdrop-blur-md bg-white/5 
             border border-white/10 hover:border-white/30 
             transition-all duration-500 block cursor-pointer
             hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/40
             focus:outline-none focus:ring-2 focus:ring-white/40"
                        >
                            {/* Background Image */}
                            <Image
                                src={project.image?.[0]}   // first image from array
                                alt={project.title}
                                fill
                                className="object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                                priority={index === 0}
                            />

                            {/* Dark overlay for readability */}
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500" />

                            {/* Hover gradient effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 p-8 w-full z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-3xl font-bold text-white mb-2">
                                    {project.title}
                                </h3>
                                <p className="text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    {project.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
