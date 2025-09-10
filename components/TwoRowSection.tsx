import Image from "next/image";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export default function TwoRowSection() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16 ">
            {/* Row 1: background image with inner image */}
            <div className="relative h-72 sm:h-96 overflow-hidden rounded-2xl">
                {/* Background image */}
                <Image
                    src="/nebula.svg"
                    alt="Background"
                    fill
                    priority
                    className=""
                />
            </div>

            {/* Row 2: 3 columns with heading, text, and CTA */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {[
                    {
                        title: "Migrate in minutes",
                        text: "GitBook’s UI is simple, adaptable, and beautiful out of the box. Import content in one click from Confluence, Notion, GitHub and more — or just start typing. Then add videos, live sandbox environments and more using powerful blocks and integrations.",
                        cta: "Get started",
                    },
                    {
                        title: "Your team’s docs workflow, right where they work",
                        text: "Set up a two-way sync with a GitHub or GitLab repository and your engineers can write docs right in their code editor, while your technical writers work in GitBook.",
                        cta: "See options",
                    },
                    {
                        title: "Control access for authorized users",
                        text: "Publish access-protected docs for key customers or use cases. Then secure them using your own authentication platform or one of our built-in integrations.",
                        cta: "View docs",
                    },
                ].map((card, i) => (
                    <div
                        key={i}
                        className="rounded-xl border border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#123a42]"
                    >
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                            {card.title}
                        </h3>
                        <p className="mt-2 text-slate-600 dark:text-slate-300">{card.text}</p>
                        <button
                            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                            type="button"
                        >
                            {card.cta}
                            <ArrowRightIcon className="h-4 w-4" />
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}