import Image from "next/image";
import { ArrowRight } from "lucide-react"; // icon for button

export default function Hero() {
    return (
        <section className="relative">
            <div className="mx-auto max-w-5xl px-6 py-18 lg:grid lg:grid-cols-2 lg:gap-12 lg:px-8">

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
                <div className="mt-12 flex items-center justify-center lg:mt-0">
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
