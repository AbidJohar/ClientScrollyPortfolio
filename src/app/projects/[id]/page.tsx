"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import Image from "next/image";

export default function ProjectDetail() {
    const { id } = useParams<{ id: string }>();
    const project = projects.find((p) => p.id === id);

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    if (!project) {
        return (
            <main className="relative min-h-screen bg-[#121212] text-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                    <Link href="/" className="text-blue-400 hover:text-blue-300 transition-colors">
                        &larr; Back to Home
                    </Link>
                </div>
            </main>
        );
    }

    // Split description into paragraphs
    const parts = project.longDescription.split("\n\n");

    // Handle previous/next image
    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? project.image.length - 1 : prev - 1));
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev === project.image.length - 1 ? 0 : prev + 1));
    };

    return (
        <main className="relative min-h-screen bg-[#121212] text-white py-20 px-4 md:px-12">
            <div className="max-w-5xl mx-auto">
                {/* Navigation */}
                <Link
                    href="/"
                    className="inline-flex items-center text-white/60 hover:text-white transition-colors mb-12"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Projects
                </Link>

                {/* Header */}
                <header className="mb-16">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">{project.title}</h1>
                    <p className="text-xl text-white/60 max-w-2xl">{project.description}</p>
                </header>

                {/* Image Carousel */}
                <div className="relative w-full rounded-2xl overflow-hidden bg-white/5 border border-white/10 mb-16">
                    <div className="relative aspect-video w-full">
                        <Image
                            src={project.image[currentImageIndex]}
                            alt={`${project.title} image ${currentImageIndex + 1}`}
                            className="w-full h-full object-contain"
                            priority
                        />
                    </div>

                    {/* Navigation Buttons */}
                    {project.image.length > 1 && (
                        <>
                            <button
                                onClick={prevImage}
                                className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors shadow-lg backdrop-blur-sm"
                            >
                                &#8592;
                            </button>
                            <button
                                onClick={nextImage}
                                className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors shadow-lg backdrop-blur-sm"
                            >
                                &#8594;
                            </button>
                        </>
                    )}
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2">
                        <h2 className="text-3xl font-bold mb-6">Project overview</h2>

                        <div className="prose prose-invert max-w-none text-white/80 leading-relaxed text-lg">
                            <p>{parts[0]}</p>
                            {parts[1] && (
                                <>
                                    <br />
                                    <p>{parts[1]}</p>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="md:col-span-1">
                        <div className="bg-white/5 rounded-xl p-8 border border-white/10">
                            <h3 className="text-xl font-bold mb-6">Project Details</h3>

                            <div className="space-y-6">
                                <div>
                                    <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Type</p>
                                    <p className="font-medium">{project.type}</p>
                                </div>

                                <div>
                                    <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Year</p>
                                    <p className="font-medium">{project.year}</p>
                                </div>

                                <div>
                                    <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Tech Stack</p>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {project.tech_stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 bg-white/10 rounded-full text-xs hover:bg-white/20 transition-colors"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                {
                                    project.link != "#" && (
                                        <div className="pt-6 border-t border-white/10">
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block w-full text-center bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors"
                                            >
                                                Visit Live Site
                                            </a>
                                        </div>
                                    )
                                }

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
