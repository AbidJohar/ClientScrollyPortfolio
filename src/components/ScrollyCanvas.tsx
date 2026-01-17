"use client";

import { useRef, useEffect, useState, RefObject } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { PacmanLoader } from "react-spinners";

interface ScrollyCanvasProps {
    numFrames: number;
    scrollRef: RefObject<HTMLElement>;
}

export default function ScrollyCanvas({
    numFrames,
    scrollRef,
}: ScrollyCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const { scrollYProgress } = useScroll({
        target: scrollRef,
        offset: ["start start", "end end"],
    });

    const currentIndex = useTransform(
        scrollYProgress,
        [0, 1],
        [0, numFrames - 1]
    );

    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        // for (let i = 0; i < numFrames; i++) {
        //     const img = new Image();
        //     const filename = `frame_${i.toString().padStart(3, "0")}.png`;
        //     img.src = `/sequence/${filename}`;
        //     img.onload = () => {
        //         loadedCount++;
        //         if (loadedCount === numFrames) {
        //             setIsLoaded(true);
        //         }
        //     };
        //     loadedImages.push(img);
        // }
        for (let i = 0; i < numFrames; i++) {
            const img = new Image();
            const base = `frame_${i.toString().padStart(3, "0")}`;

            const try067 = `/sequence/${base}_delay-0.067s.png`;
            const try066 = `/sequence/${base}_delay-0.066s.png`;

            img.src = try067;

            img.onerror = () => {
                // If 0.067 doesn't exist, try 0.066
                img.src = try066;
            };

            img.onload = () => {
                loadedCount++;
                if (loadedCount === numFrames) {
                    setIsLoaded(true);
                }
            };

            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [numFrames]);

    const render = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !isLoaded) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[Math.floor(index)];
        if (!img) return;

        const dpr = window.devicePixelRatio || 1;

        if (
            canvas.width !== window.innerWidth * dpr ||
            canvas.height !== window.innerHeight * dpr
        ) {
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
        }

        const w = window.innerWidth;
        const h = window.innerHeight;
        const imgRatio = img.width / img.height;
        const winRatio = w / h;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (winRatio > imgRatio) {
            drawWidth = w;
            drawHeight = w / imgRatio;
            offsetX = 0;
            offsetY = (h - drawHeight) / 2;
        } else {
            drawWidth = h * imgRatio;
            drawHeight = h;
            offsetX = (w - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(currentIndex, "change", (latest) => {
        render(latest);
    });

    useEffect(() => {
        if (isLoaded) render(0);
    }, [isLoaded]);

    useEffect(() => {
        const handleResize = () => render(currentIndex.get());
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [isLoaded, currentIndex]);

    return (
        <>
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="block w-full h-full object-cover"
                    style={{ width: "100%", height: "100%" }}
                />
            </div>

            {/* Fullscreen black loading overlay */}
            {!isLoaded && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white">
                    <PacmanLoader color="#ffffffff" />


                </div>
            )}
        </>
    );
}
