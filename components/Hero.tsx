"use client"
import Image from "next/image";
import { ArrowRight } from "lucide-react"; // icon for button
import { useRef, useEffect } from "react";

export default function Hero() {
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!imageRef.current) return;

            // Get image bounds for precise 3D calculation
            const rect = imageRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            // Calculate mouse position relative to image center
            const deltaX = e.clientX - centerX;
            const deltaY = e.clientY - centerY;

            // Normalize values based on image size for consistent 3D effect
            const maxDistance = Math.max(rect.width, rect.height);
            const normalizedX = (deltaX / maxDistance) * 2;
            const normalizedY = (deltaY / maxDistance) * 2;

            // 3D rotation calculations (like a real 3D model)
            const rotateY = normalizedX * 25; // Horizontal rotation (left/right tilt)
            const rotateX = -normalizedY * 25; // Vertical rotation (up/down tilt)

            // 3D translation with depth
            const translateX = normalizedX * 10;
            const translateY = normalizedY * 10;
            const translateZ = Math.abs(normalizedX) * 2 + Math.abs(normalizedY) * 2; // Moves forward on movement

            // Scale effect - grows slightly when moving away from center
            const distance = Math.sqrt(normalizedX * normalizedX + normalizedY * normalizedY);
            const scale = 1 + distance * 0.05;

            // Apply 3D transform with perspective
            imageRef.current.style.transform = `
                perspective(1200px)
                translate3d(${translateX}px, ${translateY}px, ${translateZ}px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale3d(${scale}, ${scale}, 1)
            `;
        };

        const handleMouseLeave = () => {
            if (!imageRef.current) return;
            // Smooth reset to original 3D position
            imageRef.current.style.transform = `
                perspective(1200px)
                translate3d(0px, 0px, 0px)
                rotateX(0deg)
                rotateY(0deg)
                scale3d(1, 1, 1)
            `;
        };

        // Listen to mouse movement on the entire document
        document.addEventListener('mousemove', handleMouseMove);
        if (imageRef.current) {
            imageRef.current.addEventListener('mouseleave', handleMouseLeave);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            if (imageRef.current) {
                imageRef.current.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, []);

    return (
        <section className="relative">
            <div className="mx-auto max-w-6xl px-6 py-18 lg:grid lg:grid-cols-2 lg:gap-12 lg:px-8">

                {/* Left Column */}
                <div className="flex flex-col justify-center">
                    {/* Small Icon */}
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-300">
                        <Image src="/assets/icons/documentation.svg" alt="Docs Icon" width={20} height={20} />
                        PUBLIC DOCS
                    </div>

                    {/* Heading */}
                    <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-1xl">
                        Don’t build a docs platform. <br />
                        <span className="text-[#bbdde5]">Just create great docs.</span>
                    </h1>

                    {/* Description */}
                    <p className="mt-6 text-lg text-gray-300">
                        Collaborate, publish and maintain product documentation your users
                        will love with the ultimate all-in-one docs platform. Used by
                        150,000 startups, enterprises, and open-source projects.
                    </p>

                    {/* Button */}
                    <div className="mt-8">
                        <button className="inline-flex items-center gap-2 rounded-md bg-gray-100 px-5 py-3 text-gray-900 hover:bg-gray-200">
                            <span>Start for free</span>
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Right Column */}
                <div
                    ref={imageRef}
                    className="mt-12 flex items-center justify-center lg:mt-0 transition-transform duration-200 ease-out"
                    style={{
                        transformStyle: 'preserve-3d',
                        transformOrigin: 'center center',
                        willChange: 'transform',
                    }}
                >
                    <Image
                        src="/hero.svg"
                        alt="Hero Illustration"
                        width={400}
                        height={400}
                        className="rounded-xl shadow-lg"
                    />
                </div>
            </div>
        </section>
    );
}
