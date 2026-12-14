import React from 'react'

const email = 'ryanedavis@gmail.com'
const interestLink = (subject, body) =>
  'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)

const ambassadorInterest = interestLink('ICA | Ghost Money Millionaire Ambassador Interest',
  'Hello ICA,\n\nI am interested in the upcoming Ghost Money Millionaire ambassador program.\n\nName: \nEmail: \nOptional social profile: \n\nThank you!')
const sellerInterest = interestLink('ICA | Private Circulation Group Seller Interest',
  'Hello ICA,\n\nI am interested in future Private Circulation Group creator or seller opportunities.\n\nName: \nEmail: \nBrand or products: \n\nThank you!')

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'

export default function Opportunities() {
  return (
    <section id="opportunities" aria-labelledby="opportunities-title" className="relative scroll-mt-24 px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 border-l-4 border-orange-400 pl-5 md:pl-7">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.24em] text-orange-300">ICA / Jobs &amp; Opportunities</p>
          <h2 id="opportunities-title" className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
            We don't just build technology.<br className="hidden md:block" /> We create <span className="text-orange-300">opportunities.</span>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 md:text-lg">We're building independent brands, businesses and new ways for people to earn. Explore our first ambassador program and future marketplace opportunities.</p>
        </div>

        <article className="relative overflow-hidden rounded-3xl border border-lime-300/35 bg-gradient-to-br from-[#101b0b] via-[#08130e] to-[#090e16] shadow-2xl shadow-black/40">
          <div className="h-1.5 bg-gradient-to-r from-lime-300 via-emerald-400 to-lime-500" aria-hidden="true" />
          <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1.35fr_.65fr] lg:items-center">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-lime-300/35 bg-lime-300/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-lime-200">Coming soon · Expressions of interest</p>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-lime-300">Ghost Money Millionaire™</p>
              <h3 className="text-3xl font-black tracking-tight text-white md:text-5xl">Brand Ambassador Program</h3>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">Represent our original streetwear brand, share personalized referral links, and earn commissions on qualifying sales once the program launches.</p>
              <ul className="mt-6 grid gap-3 text-sm font-semibold text-slate-100 sm:grid-cols-2">
                {['Flexible, remote promotion', 'Commission-based earnings', 'Personal ambassador dashboard (planned)', 'No inventory required'].map(item => (
                  <li key={item} className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3"><span aria-hidden="true" className="text-lime-300">✓</span>{item}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a href={ambassadorInterest} className={'inline-flex rounded-xl bg-lime-300 px-5 py-3 font-black text-[#10200b] transition hover:bg-lime-200 ' + focus}>Register Your Interest →</a>
                <a href="https://redavi19-asu.github.io/GhostMoneyMillionaire/" target="_blank" rel="noopener noreferrer" className={'inline-flex rounded-xl border border-lime-300/30 px-5 py-3 font-bold text-lime-100 hover:bg-white/5 ' + focus}>Explore the Brand ↗</a>
              </div>
              <p className="mt-4 max-w-xl text-xs leading-5 text-slate-400">Interest requests open an email draft for you to send. Program terms, commission rates, onboarding and payouts are not yet available. Earnings are not guaranteed; no banking or tax details are requested here.</p>
            </div>
            <div className="relative flex flex-col items-center rounded-3xl border border-lime-300/20 bg-black/30 p-6 text-center md:p-9">
              <img src={import.meta.env.BASE_URL + 'ghost-money-mark.svg'} alt="Ghost Money Millionaire crowned ghost mascot" width="160" height="160" className="mb-5 h-36 w-36 object-contain md:h-44 md:w-44" />
              <div className="text-7xl font-black leading-none tracking-tight text-lime-300 md:text-8xl">05</div>
              <p className="mt-3 text-sm font-black uppercase tracking-[.19em] text-white">Planned ambassador spots</p>
              <p className="mt-3 text-sm text-slate-400">Our first ambassador cohort</p>
            </div>
          </div>
        </article>

        <article className="relative mt-6 overflow-hidden rounded-3xl border border-violet-300/30 bg-gradient-to-br from-[#151321] via-[#10121b] to-[#090b12] p-6 shadow-xl md:p-10">
          <div className="grid gap-7 md:grid-cols-[auto_1fr] md:items-center">
            <div className="flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-violet-200/30 bg-black/30 text-center shadow-lg md:h-40 md:w-40">
              <span className="bg-gradient-to-r from-slate-200 via-violet-200 to-cyan-200 bg-clip-text text-3xl font-black tracking-widest text-transparent md:text-4xl">PCG™</span>
              <span className="mt-2 text-[10px] font-semibold tracking-widest text-slate-300">CURATED</span>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-violet-200">Future opportunities · Access the Uncommon</p>
              <h3 className="text-2xl font-black tracking-tight text-white md:text-4xl">Private Circulation Group™</h3>
              <p className="mt-2 font-semibold text-slate-200">Independent creator &amp; seller opportunities</p>
              <p className="mt-3 max-w-2xl leading-7 text-slate-300">A curated marketplace for distinctive physical goods, independent brands and entrepreneurs. Future participants may showcase approved products and grow through their own storefronts.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={sellerInterest} className={'rounded-xl bg-slate-100 px-5 py-3 font-bold text-slate-950 transition hover:bg-violet-100 ' + focus}>Express Seller Interest →</a>
                <a href="https://preview.privatecirculationgroup.com/" target="_blank" rel="noopener noreferrer" className={'rounded-xl border border-violet-200/30 px-5 py-3 font-bold text-violet-100 hover:bg-white/5 ' + focus}>Explore PCG Preview ↗</a>
              </div>
              <p className="mt-3 text-xs text-slate-400">Marketplace participation is subject to future launch and approval.</p>
            </div>
          </div>
        </article>
        <p className="mt-8 text-center text-sm font-semibold tracking-wide text-slate-300">Building technology. Building businesses. Creating opportunities.</p>
      </div>
    </section>
  )
}
