"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { RefObject } from "react";

export default function Overlay({
    scrollRef,
}: {
    scrollRef: RefObject<HTMLElement>;
}) {
    const { scrollYProgress } = useScroll({
        target: scrollRef,
        offset: ["start start", "end end"],
    });

    const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.4], [0, -50]);


    const opacity2 = useTransform(scrollYProgress, [0.2, 0.4, 0.6], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.2, 0.6], [50, -50]);

    const opacity3 = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.4, 1], [50, -0]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center">
            {/* Section 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="fixed top-1/2 left-15 translate-y-1/5 text-center w-full"
            >
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white">
                    I'm Aqeel
                </h1>
                <p className="text-xl md:text-5xl mt-4 text-gray-900">
                    <span className="[-webkit-text-stroke:0.6px_#000000] text-gray-200">
                        Flutter
                    </span>{" "}
                    <span className="[-webkit-text-stroke:0.6px_#000000] text-gray-200">
                        Developer.
                    </span>
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="fixed top-1/2 left-10 md:left-20 -translate-y-1/2 max-w-lg"
            >
                <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                    I build digital <br /> experiences.
                </h2>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="fixed top-1/2 right-10 md:right-20 -translate-y-1/2 max-w-lg text-right"
            >
                <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                    Bridging design <br /> and engineering.
                </h2>
            </motion.div>
        </div>
    );
}
