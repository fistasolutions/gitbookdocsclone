import React from 'react'
import Hero from '@/components/Hero'
import LogoCarousel from '@/components/LogoCarousel'
import TwoRowSection from '@/components/TwoRowSection'
import DocsSection from '@/components/DocsSection'
import Quarter from '@/components/Quarter'
import InfoCard from '@/components/InfoCard'
import ThreeColumnCards from '@/components/ThreeColumnCards'
import CallToActionCard from '@/components/CallToActionCard'
import Footer from '@/components/Footer'

function page() {
  return (
    <>
      <div
      >
        <Hero />
        <LogoCarousel />
        <section className="mx-auto max-w-7xl px-6 py-16 lg:grid lg:grid-cols-2 lg:gap-12 lg:px-8">
          <h1 className='text-4xl font-bold leading-tight sm:text-3xl'>Fast, beautiful docs <br />
            <span className='text-[#bbdde5]'>out of the box</span>
          </h1>
        </section>
        <TwoRowSection />
        <section className="mx-auto max-w-7xl px-6 py-10 flex items-center justify-center text-center">
          <h1 className="font-bold leading-tight sm:text-3xl md:text-4xl lg:text-3xl">
            Powering documentation for <br />
            <span className="text-[#bbdde5]">all kinds of products</span>
          </h1>
        </section>
        <DocsSection />
        <Quarter />

      </div >
      <section className="mx-auto max-w-7xl px-6 py-16 lg:grid lg:grid-cols-2 lg:gap-12 lg:px-8">
        <h1 className='text-4xl font-bold leading-tight sm:text-3xl'>One workflow.  <br />
          <span className='text-[#bbdde5]'>Many ways of working.
          </span>
        </h1>
      </section>
      <div className="">
        <InfoCard
          image="/revision-history.jpg"
          imageAlt="Product"
          heading="Collaborate on docs like you collaborate on code"
          description="GitBook uses a Git-like branching workflow. So everyone can work in their own branch, then request a review and merge when ready. Which means fewer conflicts, and better quality docs."
          features={[
            {
              icon: "/ani-1.gif",
              iconAlt: "Speed",
              title: "A modern Markdown editor",
              description: "GitBook’s editor recognizes code blocks, tables, and much more. Plus, with integrations you can bring in the tools you use every day to make your public docs more useful and engaging than ever.",
            },
            {
              icon: "/ani-2.gif",
              iconAlt: "Security",
              title: "Reach consensus faster",
              description: "With inline comments, you can discuss the content on your page in context — with the people that matter. While in-app and email notifications keep everyone in the loop.",
            },
          ]}
        />
      </div>

      <section className="mx-auto max-w-7xl px-6">
        <h1 className='text-4xl font-bold leading-tight sm:text-3xl'>Automate everything</h1>
      </section>

      <ThreeColumnCards
        features={[
          {
            background: "/add-pattern.svg",
            icon: "/ani-3.gif",
            iconAlt: "Speed",
            title: "Create interactive API \n docs",
            description: "Add API definition files to instantly \n generate docs for your users. And \n because our OpenAPI blocks are \n interactive, your customers can run \n API endpoint tests without even leaving the \n page.",
            buttonText: "Find out More",
          },
          {
            background: "/add-pattern.svg",
            icon: "/ani-4.gif",
            iconAlt: "Security",
            title: "Build your own \n integrations",
            description: "Want to add extra functionality to your \n docs? No problem — you can build your \n own integrations using our developer \n platform.",
            buttonText: "Read the docs",
          },
          {
            background: "/add-pattern.svg",
            icon: "/ani-5.gif",
            iconAlt: "Cloud",
            title: "Find and fix broken links",
            description: "Forget broken links littering your pages.\n When you rename a page, GitBook \n automatically creates a redirect. And our \n broken link detector will tell you if your \n docs are linking to a docs page that no \n longer exists.",
            buttonText: "Explore Docs",
          },
        ]}
      />

      <CallToActionCard
        logo="/gitbook-icon.webp"
        logoAlt="GitBook Logo"
        heading="Get started for free"
        description="Play around with GitBook and set up your docs for free. Add your team and pay when you're ready."
        demoButtonText="Get a demo"
        ctaButtonText="Start for free"
        companyLogos={[
          { src: "/nvidia.webp", alt: "DeepL" },
          { src: "/carta.webp", alt: "Rason" },
          { src: "/ericsson.webp", alt: "NordVPN" },
          { src: "/cisco.webp", alt: "Fluent" },
          { src: "/fedex.webp", alt: "WhereBy" },
          { src: "/zoom.webp", alt: "Snyk" },
          { src: "/amazon.webp", alt: "Boxlang" },
        ]}
      />

      <Footer />
    </>
  )
}

export default page