"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

const logos = [
    "/1-Deepl.svg",
    "/2-rason.svg",
    "/3-NordVPN.svg",
    "/4-fleunt.svg"
];

export default function LogoCarousel() {
    // Adjust speed by changing --marquee-duration here (e.g., "20s" or "40s")
    const speedVar = { "--marquee-duration": "28s" } as CSSProperties;

    return (
        <section className="relative">
            {/* Background: left black -> right gradient */}
            <div className="absolute inset-0 -z-10" />

            <div className="relative mx-auto max-w-7xl px-4 py-3">
                {/* Fade both sides via mask */}
                <div className="mask-fade-x relative h-16 sm:h-20 overflow-hidden">
                    {/* Row A */}
                    <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-nowrap items-center gap-12 marquee-track pause-on-hover"
                        style={speedVar}
                    >
                        {logos.map((src, i) => (
                            <Image
                                key={`a-${i}`}
                                src={src}
                                alt={`Logo ${i + 1}`}
                                width={90}
                                height={20}
                                className="h-auto w-auto opacity-80 transition-opacity hover:opacity-100"
                                priority={i < 4}
                            />
                        ))}
                    </div>

                    {/* Row B (offset, fills the gap) */}
                    <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-nowrap items-center gap-8 marquee-track2 pause-on-hover"
                        style={speedVar}
                        aria-hidden="true"
                    >
                        {logos.map((src, i) => (
                            <Image
                                key={`b-${i}`}
                                src={src}
                                alt=""
                                width={120}
                                height={48}
                                className="h-12 w-auto opacity-80"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}