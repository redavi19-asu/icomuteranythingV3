import React from 'react'
import { motion } from 'framer-motion'

export default function FeaturedProducts() {
  return (
    <section id="featured-products" aria-labelledby="featured-products-title" className="relative px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">The latest from I Computer Anything</p>
          <h2 id="featured-products-title" className="section-title mb-3">Featured &amp; New Products</h2>
          <p className="section-subtitle">Discover our newest software for delivery professionals and growing brands.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <motion.article initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="overflow-hidden rounded-3xl border border-blue-300/35 bg-gradient-to-br from-[#061b37] via-[#0a3563] to-[#061b37] shadow-xl">
            <div className="h-1.5 bg-[#ce1734]" aria-hidden="true" />
            <div className="p-7 md:p-9">
              <img src="/images/boxroute/app-icon.png" alt="" width="72" height="72" className="mb-5 h-[72px] w-[72px] rounded-2xl shadow-xl" />
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-100">Available for iPhone</p>
              <h3 className="mb-3 text-3xl font-bold text-white">BoxRoute USA</h3>
              <p className="mb-6 leading-relaxed text-blue-100">Scan packages, organize stops, and navigate your delivery route with spoken directions.</p>
              <div className="flex flex-wrap items-center gap-4">
                <a href="/boxroute/" className="rounded-xl bg-white px-5 py-3 font-bold text-[#061b37] hover:bg-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore BoxRoute →</a>
                <a href="https://apps.apple.com/us/app/boxroute-usa/id6839153752" aria-label="Download BoxRoute USA on the App Store" className="inline-flex rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><img src="/images/download-on-the-app-store.svg" alt="Download on the App Store" width="144" height="48" className="block h-12 w-36" /></a>
              </div>
            </div>
          </motion.article>
          <motion.article initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="overflow-hidden rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-black via-[#0b1113] to-[#071b1d] shadow-xl">
            <div className="h-1.5 bg-[#f23b4b]" aria-hidden="true" />
            <div className="p-7 md:p-9">
              <img src="/images/social-director/app-icon.png" alt="AI Social Director logo" width="72" height="72" className="mb-5 h-[72px] w-[72px] rounded-2xl shadow-xl" />
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-200">In development · Coming soon</p>
              <h3 className="mb-3 text-3xl font-bold text-white">AI Social Director</h3>
              <p className="mb-6 leading-relaxed text-gray-200">Plan campaigns, create content, and organize your brand’s social presence in one workspace.</p>
              <p className="mb-4 text-sm font-semibold text-cyan-200">Planned pricing · Basic $15/month · Pro $30/month</p>
              <a href="/social-director/" className="inline-flex rounded-xl bg-cyan-300 px-5 py-3 font-bold text-black hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">Explore AI Social Director →</a>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
