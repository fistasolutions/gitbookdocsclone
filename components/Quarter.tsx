import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Quarter() {
    return (
        <section className="relative bg-[#f6f4fc]">
            <div className="mx-auto max-w-7xl px-6 py-24 lg:grid lg:grid-cols-2 lg:gap-16 lg:px-8">

                {/* Left Column */}
                <div className="relative flex items-center justify-center">
                    {/* Background Image */}
                    <Image
                        src="/bg-pattern.svg"
                        alt="Background Illustration"
                        width={520}
                        height={420}
                        className="rounded-xl absolute"
                    />

                    {/* Foreground Image */}
                    <Image
                        src="/headquaretr.svg"
                        alt="Foreground Illustration"
                        width={440}
                        height={440}
                        className="rounded-xl relative z-10 shadow-lg"
                    />
                </div>

                {/* Right Column */}
                <div className="flex flex-col justify-center mt-12 lg:mt-0">
                    {/* Small Icon */}
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
                        <Image
                            src="/assets/icons/showcase.svg"
                            alt="Search Icon"
                            width={18}
                            height={18}
                        />
                        GITBOOK AI
                    </div>

                    {/* Heading */}
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                        Let your users find <br /> the answers they need
                    </h2>

                    {/* Description */}
                    <p className="mt-6 text-base text-gray-600 leading-relaxed max-w-lg">
                        GitBook AI constantly indexes the content on your published site.
                        So your customers can simply ask a question from any page — GitBook
                        AI will scan your docs and summarize an answer for them in seconds.
                    </p>

                    {/* Button */}
                    <div className="mt-8">
                        <button className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-900 shadow-sm hover:bg-gray-50 transition">
                            Learn more
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
