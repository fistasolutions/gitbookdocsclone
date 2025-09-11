import React from 'react'
import Footer from '@/components/Footer'

function page() {
    return (
        <>
            <div className='bg-url("/product-bg.jpg")'>
                <section className="mx-auto max-w-7xl px-6 py-10 flex items-center justify-center text-center">
                    <h1 className="font-bold leading-tight sm:text-3xl md:text-4xl lg:text-3xl">
                        Explore GitBook, <br />
                        <span className="text-[#bbdde5]">the ultimate docs platform</span>
                    </h1>
                </section>
                <Footer />
            </div>
        </>
    )
}

export default page