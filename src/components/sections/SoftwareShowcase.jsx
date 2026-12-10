import React, { useState } from 'react'
import { motion } from 'framer-motion'

const DISPATCH_URL = 'https://redavi19-asu.github.io/icomputer-dispatch-platform/'
const ICA_UNIFIED_URL = 'https://unified.icomputeranything.com/'
const ICA_UNIFIED_TRIAL_URL = 'https://unified.icomputeranything.com/register'
const ICA_PREVIEW_URL = '/images/ica-unified-dashboard-preview-light.svg'
const ICA_UNIFIED_ICON_URL = 'https://raw.githubusercontent.com/redavi19-asu/ICA-unified-/main/Daylight%20Global%20News%20LMS%20AMS%20Icon.png'
const ICA_CONTROL_ICON_URL = 'https://redavi19-asu.github.io/ica-control/branding/icon-512.png'
const URBAN_DIRECTOR_ICON_URL = '/images/urban-director-icon.svg?v=20261115-ringless'
const URBAN_CARRIER_ICON_URL = '/images/urban-carrier-icon.svg'
const SCENEPILOT_URL = 'https://urbandirector.icomputeranything.com/'
const ICA_CONTROL_URL = 'https://redavi19-asu.github.io/ica-control/'
const ICA_CONTROL_CONSOLE_URL = 'https://redavi19-asu.github.io/ica-control/#/console'

const urbanDirectorShots = [
  ['01-director-console.png', 'Director Console and Multiview', 'Live Preview and Program monitors, camera slots, and production status'],
  ['02-camera-sources.png', 'Camera Sources', 'Director camera, main camera and screen sharing controls'],
  ['03-production-controls.png', 'Live Production Controls', 'Transition, audio, recording and instant replay controls'],
  ['04-broadcast-graphics.png', 'Broadcast Graphics', 'Lower thirds, ticker, countdown, images and logo tools'],
  ['05-multistream.png', 'Broadcast and Multistream', 'Live streaming destinations and broadcast setup'],
  ['06-editor-launch.png', 'Pro Editor and Replay Studio', 'Editor entry point from the production console'],
]

function UrbanDirectorShot({ file, title, alt }) {
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  // Explicit asset revision helps iPhone Safari refresh a previously cached failure.
  const src = `/images/urban-director/${file}?v=20261115-2${attempt ? `-${attempt}` : ''}`
  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-black/45 p-4 text-center shadow-2xl">
      <figcaption className="mb-4 flex flex-wrap items-center justify-center gap-2 border-b border-white/10 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-300">
        <span>{title}</span><span className="text-amber-200">Actual studio screenshot</span>
      </figcaption>
      {failed ? (
        <div className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-lg border border-amber-300/25 bg-black/50 p-4 text-sm text-gray-200">
          <p className="m-0">Screenshot couldn't load on this device.</p>
          <button type="button" className="rounded-lg border border-amber-300/50 px-4 py-2 text-amber-200" onClick={() => { setFailed(false); setAttempt((n) => n + 1) }}>Retry screenshot</button>
        </div>
      ) : (
        <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`View full ${title} screenshot`} className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
          <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className="block h-auto w-full rounded-lg border border-white/10" />
        </a>
      )}
    </figure>
  )
}

function SoftwareShowcase({ onRequestService }) {
  const [showUnifiedPreview, setShowUnifiedPreview] = useState(false)

  const cloudCapabilities = [
    'Full-Stack Development',
    'Cloud Application Development',
    'SaaS Architecture',
    'Serverless Architecture',
    'Cloudflare Workers',
    'API Integration',
    'Database Integration',
    'Authentication & Business Workflows',
  ]

  return (
    <section id="software" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-slate-950 via-blue-950/45 to-black p-8 md:p-10 mb-20 shadow-2xl shadow-cyan-950/20"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.14),transparent_34%),radial-gradient(circle_at_85%_75%,rgba(59,130,246,0.12),transparent_32%)] pointer-events-none" />
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300 mb-4">Cloud & Full-Stack Development</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">Cloud-based software built from front end to back end.</h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              I Computer Anything designs and develops full-stack cloud applications that connect modern front ends with serverless backend services, APIs, databases, authentication, and business workflows. The goal is complete software that can run in the cloud without depending on a single local server.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {cloudCapabilities.map((item) => (
                <span key={item} className="px-3 py-2 rounded-lg border border-cyan-300/15 bg-cyan-400/5 text-sm text-cyan-100">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-300 mb-4">Software by I Computer Anything</p>
          <h2 className="section-title mb-2">Urban Carrier OS</h2>
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-gray-300 mb-2">
            Urban Carrier Operating System
          </p>
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-cyan-300 mb-6">
            Business • Driver • Customer Logistics Software
          </p>
          <p className="section-subtitle">
            A cloud-based full-stack logistics platform that connects the business, the people in the field,
            and the customer from booking through completion.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-orange-300/35 bg-gradient-to-br from-[#061a33] via-[#0a4a91] to-[#0f87d9] p-8 md:p-12 shadow-2xl shadow-blue-950/35"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_16%,rgba(255,255,255,0.20),transparent_28%),radial-gradient(circle_at_16%_82%,rgba(249,115,22,0.18),transparent_30%)] pointer-events-none" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <img src={URBAN_CARRIER_ICON_URL} alt="Urban Carrier OS icon" className="mb-6 h-24 w-24 rounded-[1.6rem] border border-white/50 bg-white object-cover p-1 shadow-2xl shadow-blue-950/35" />
              <div className="inline-flex px-3 py-1 rounded-full border border-orange-300/35 bg-orange-400/15 text-xs font-semibold text-orange-100 mb-5">
                Flagship Cloud Logistics Software
              </div>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">Dispatch. Route. Track. Run modern carrier operations.</h3>
              <p className="text-orange-200 font-semibold tracking-wide mb-5">Business → Driver → Customer</p>
              <p className="text-gray-300 leading-relaxed text-lg max-w-2xl">
                Urban Carrier OS acts as the cloud-connected middle layer between your company, your drivers or field team,
                and your customers — receiving jobs, assigning work, managing field progress, and keeping the customer informed in one connected system.
              </p>

              <div className="mt-8 lg:hidden">
                <div className="overflow-hidden rounded-[2rem] border border-white/30 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
                <iframe
                  src={`${DISPATCH_URL}visual/city`}
                  title="Live 3D Urban Carrier city"
                  className="block aspect-[16/10] w-full rounded-[1.6rem] border-0 bg-[#061a33]"
                  loading="lazy"
                  scrolling="no"
                  aria-label="Live 3D Urban Carrier city with couriers and delivery vehicles"
                />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    ['Dispatch', 'Live jobs + assignments'],
                    ['Driver', 'Routes + field updates'],
                  ].map(([title, label]) => (
                    <div key={title} className="rounded-xl border border-white/25 bg-[#061a33]/82 px-3 py-3 backdrop-blur">
                      <strong className="block text-xs text-orange-200">{title}</strong>
                      <span className="mt-1 block text-[10px] text-white/65">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {['Business Workspace', 'Booking', 'Dispatch', 'Driver App', 'Customer Updates', 'Billing', 'Cloud Backend'].map((item) => (
                  <span key={item} className="px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-gray-200">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-start gap-3">
                <a
                  href={DISPATCH_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center items-center px-7 py-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold transition-all shadow-lg shadow-orange-950/25"
                >
                  View Urban Carrier OS
                </a>
                <a
                  href={`${DISPATCH_URL}plans`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center items-center px-7 py-4 rounded-xl border border-white/30 bg-white/10 hover:bg-white/15 text-white font-semibold transition-all"
                >
                  Plans & Subscription
                </a>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="overflow-hidden rounded-[2rem] border border-white/30 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <iframe
                src={`${DISPATCH_URL}visual/city`}
                title="Live 3D Urban Carrier city"
                className="block aspect-[16/10] w-full rounded-[1.6rem] border-0 bg-[#061a33]"
                loading="lazy"
                scrolling="no"
                aria-label="Live 3D Urban Carrier city with couriers and delivery vehicles"
              />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  ['Dispatch', 'Live jobs + assignments'],
                  ['Driver', 'Routes + field updates'],
                ].map(([title, label]) => (
                  <div key={title} className="rounded-xl border border-white/25 bg-[#061a33]/82 px-3 py-3 backdrop-blur">
                    <strong className="block text-xs text-orange-200">{title}</strong>
                    <span className="mt-1 block text-[10px] text-white/65">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <section id="boxroute-usa" aria-labelledby="boxroute-title" className="mt-24 scroll-mt-24">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-blue-300">iPhone delivery app</p>
            <h2 id="boxroute-title" className="section-title mb-3">BoxRoute USA</h2>
            <p className="section-subtitle">Package scanning, delivery navigation, and reminders for your mail route.</p>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-blue-300/30 bg-gradient-to-br from-[#061b37] via-[#0a3563] to-[#061b37] text-white">
            <div className="h-1.5 bg-[#ce1734]" aria-hidden="true" />
            <div className="grid items-center gap-10 p-7 md:grid-cols-[1.25fr_0.75fr] md:p-11">
              <div>
                <img src="/images/boxroute/app-icon.png" alt="" width="96" height="96" className="mb-6 h-24 w-24 rounded-[1.5rem] shadow-xl" />
                <h3 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">Scan the label. Plan the route. Make the delivery.</h3>
                <p className="mb-6 max-w-xl leading-relaxed text-blue-100">Scan a stack of packages, organize your stops, and follow spoken turn-by-turn directions on your iPhone.</p>
                <ul className="grid gap-x-5 gap-y-3 text-sm leading-relaxed text-blue-100 sm:grid-cols-2">
                  {[
                    'Live Apple Vision scanner with flashlight and manual entry',
                    'Confirm another package when an address repeats',
                    'Plan stops from your GPS location and choose where to finish',
                    'Follow spoken turns and an adaptive MapKit driving view',
                    'Save delivery progress and resume your route later',
                    'Open your remaining stops in Apple Maps or Google Maps',
                  ].map(feature => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#ff6175]" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl border border-white/25 bg-white/10 p-4">
                  <h4 className="mb-1 font-bold">Mail Companion</h4>
                  <p className="text-sm leading-relaxed text-blue-100">Start your mail route to see scanned package stops on the map. When you reach a matched stop, BoxRoute tells you, “You have a package for this address.”</p>
                </div>
                <div className="mt-7 border-t border-blue-200/25 pt-4">
                  <a href="https://apps.apple.com/app/boxroute-usa/id6839153752" target="_blank" rel="noopener noreferrer" aria-label="Download BoxRoute USA on the App Store" className="inline-flex rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    <img src="/images/download-on-the-app-store.svg" alt="Download on the App Store" width="144" height="48" className="block h-12 w-36" />
                  </a>
                </div>
              </div>
              <figure className="mx-auto w-full max-w-[15rem]">
                <a href="/images/boxroute/iphone-home.png" aria-label="View the full-size BoxRoute USA iPhone screenshot" className="block rounded-3xl border-2 border-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  <img src="/images/boxroute/iphone-home.png" alt="BoxRoute USA home screen showing the Scanner, route controls and sample deliveries" width="1206" height="2622" loading="lazy" decoding="async" className="block h-auto w-full rounded-[1.35rem]" />
                </a>
                <figcaption className="mt-3 text-center text-xs text-blue-100">Screenshot with sample deliveries</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <div className="text-center max-w-3xl mx-auto mt-24 mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#5eb8ff] mb-4">Cloud Business Management Software</p>
          <h2
            className="section-title mb-3"
            style={{ fontFamily: '"DM Serif Display", serif', fontWeight: 400 }}
          >
            ICA Unified
          </h2>
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-[#9db0c0] mb-6">
            LMS + AMS Business Management Platform
          </p>
          <p className="section-subtitle">
            A multi-tenant cloud SaaS workspace for learning, people, credentials, documents, compliance, and reporting — built to replace the maze of disconnected business systems.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-[#24435d] bg-[linear-gradient(160deg,#0b1b2a_0%,#07111b_64%,#0a2131_100%)] p-8 md:p-12 shadow-2xl shadow-[#07101a]/45"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(25,143,255,0.13),transparent_34%),radial-gradient(circle_at_86%_82%,rgba(94,184,255,0.08),transparent_32%)] pointer-events-none" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
            <div>
              <img
                src={ICA_UNIFIED_ICON_URL}
                alt="ICA Unified icon"
                className="mb-6 h-24 w-24 rounded-2xl bg-[#080e1c] object-contain shadow-2xl shadow-[#178cff]/20"
              />
              <div className="inline-flex px-3 py-1 rounded-full border border-[#29445b] bg-[#0a1723] text-xs font-semibold text-[#d9e9f5] mb-5">
                Multi-Tenant Cloud SaaS
              </div>
              <h3
                className="text-3xl md:text-5xl tracking-tight mb-3 text-[#edf6ff]"
                style={{ fontFamily: '"DM Serif Display", serif', fontWeight: 400 }}
              >
                One workspace for learning and business operations.
              </h3>
              <p className="text-[#5eb8ff] font-semibold tracking-wide mb-5">One company → One database → One login → One member record</p>
              <p className="text-[#9db0c0] leading-relaxed text-lg max-w-2xl">
                ICA Unified connects AMS and LMS workflows inside the same cloud platform. A company can use ICA Unified as its portal or connect its existing website to the ICA Unified backend, keeping people, learning, credentials, documents, compliance, and reporting tied to the same organization data.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {['Learning', 'People', 'Credentials', 'Documents', 'Compliance', 'Reports', 'Website Integration', 'Cloud Backend'].map((item) => (
                  <span key={item} className="px-3 py-2 rounded-lg border border-[#20384d] bg-[#091824] text-sm text-[#acd3ee]">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-start gap-3">
                <a
                  href={ICA_UNIFIED_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center items-center px-7 py-4 rounded-xl bg-[#178cff] hover:bg-[#2498ff] text-white font-bold transition-all shadow-lg shadow-[#0d76de]/25"
                >
                  View ICA Unified
                </a>
                <a
                  href={ICA_UNIFIED_TRIAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center items-center px-7 py-4 rounded-xl border border-[#29445b] bg-[#0a1723] hover:border-[#5eb8ff] hover:bg-[#0d2233] text-[#d9e9f5] font-semibold transition-all"
                >
                  Start 14-Day Trial · $299/mo After
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowUnifiedPreview(true)}
              className="group relative overflow-hidden rounded-2xl border border-[#29445b] bg-[#081521] p-2 md:p-3 text-left shadow-2xl shadow-[#07101a]/35"
              aria-label="Open ICA Unified dashboard preview"
            >
              <img
                src={ICA_PREVIEW_URL}
                alt="ICA Unified dashboard preview"
                className="block w-full h-auto rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.015]"
              />
              <span className="absolute bottom-5 right-5 rounded-full border border-[#29445b] bg-[#07101a]/90 px-4 py-2 text-xs font-semibold text-[#d9e9f5] backdrop-blur-sm">
                Tap to enlarge
              </span>
            </button>
          </div>
        </motion.div>

        <div className="text-center max-w-3xl mx-auto mt-24 mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-red-300 mb-4">Managed Cybersecurity & Device Operations</p>
          <h2 className="section-title mb-3">ICA Control</h2>
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-orange-300 mb-6">
            Endpoint • Network • AI-Assisted IT Operations
          </p>
          <p className="section-subtitle">
            A managed control platform for device health, authorized network coverage, mobile care, support workflows, and AI-assisted operations — built to give homes and businesses a clearer view of the technology they depend on.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-red-400/25 bg-gradient-to-br from-zinc-950 via-slate-950 to-orange-950/30 p-8 md:p-12 shadow-2xl shadow-red-950/20"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(239,68,68,0.14),transparent_34%),radial-gradient(circle_at_85%_80%,rgba(249,115,22,0.10),transparent_32%)] pointer-events-none" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
            <div>
              <img
                src={ICA_CONTROL_ICON_URL}
                alt="ICA Control icon"
                className="mb-6 h-24 w-24 rounded-2xl bg-white object-contain p-2 shadow-2xl shadow-red-950/30"
              />
              <div className="inline-flex px-3 py-1 rounded-full border border-red-400/30 bg-red-500/10 text-xs font-semibold text-red-100 mb-5">
                ICA Control • RMM + Cybersecurity
              </div>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
                One command center for the devices that keep your business moving.
              </h3>
              <p className="text-orange-300 font-semibold tracking-wide mb-5">
                Computer → Network → Mobile → Support
              </p>
              <p className="text-gray-300 leading-relaxed text-lg max-w-2xl">
                ICA Control brings endpoint health, update posture, security-baseline checks, authorized local-network discovery,
                mobile device care, support requests, audit history, and Ask ICA into one management experience. Customers choose what is covered,
                while I Computer Anything gets the operational view needed to monitor and support approved devices.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {['Endpoint Health', 'Network Coverage', 'Ask ICA', 'Mobile Care', 'Update Posture', 'Security Baseline', 'Remote Support', 'Audit Trail'].map((item) => (
                  <span key={item} className="px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-gray-200">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-start gap-3">
                <a
                  href={ICA_CONTROL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center items-center px-7 py-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition-all shadow-lg shadow-red-950/30"
                >
                  Open ICA Control
                </a>
                <a
                  href={ICA_CONTROL_CONSOLE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center items-center px-7 py-4 rounded-xl border border-orange-300/20 bg-orange-400/[0.07] hover:bg-orange-400/[0.12] text-orange-100 font-semibold transition-all"
                >
                  Secure Console
                </a>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-gray-500 max-w-2xl">
                ICA Control currently focuses on managed device health, visibility, support, and security posture. Advanced EDR/MDR protection will be introduced only through supported security integrations.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/45 p-4 md:p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                <span>ICA Control</span>
                <span className="text-emerald-300">Systems Online</span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  ['24', 'Managed Devices', 'text-white'],
                  ['92', 'Health Score', 'text-emerald-300'],
                  ['7', 'Network Covered', 'text-orange-300'],
                  ['2', 'Needs Review', 'text-red-300'],
                ].map(([value, label, tone]) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <strong className={`block text-2xl md:text-3xl ${tone}`}>{value}</strong>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-gray-500">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2">
                {[
                  ['Endpoint Health', 'Healthy', 'bg-emerald-400'],
                  ['Security Baseline', 'Verified', 'bg-emerald-400'],
                  ['Network Coverage', '7 selected', 'bg-orange-400'],
                  ['Ask ICA', 'Ready', 'bg-red-400'],
                ].map(([label, state, dot]) => (
                  <div key={label} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3">
                    <span className="flex items-center gap-2 text-sm text-gray-300"><i className={`h-2 w-2 rounded-full ${dot}`} />{label}</span>
                    <strong className="text-xs text-gray-400">{state}</strong>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-red-400/15 bg-red-500/[0.05] p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-red-200 mb-2">Ask ICA</p>
                <p className="m-0 text-sm leading-relaxed text-gray-300">
                  “Review this device and tell me what needs attention.”
                </p>
              </div>
            </div>
          </div>
        </motion.div>


        {/* ICA Social Director: pre-launch product showcase; not live checkout or publishing. */}
        <section id="ica-social-director" aria-labelledby="social-director-title" className="mt-24 scroll-mt-24">
          <div className="mx-auto mb-10 max-w-4xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-fuchsia-200">Conversational AI • Creative Marketing • In development</p>
            <h2 id="social-director-title" className="section-title mb-3">ICA Social Director</h2>
            <p className="section-subtitle">Your own AI-powered advertising studio, built around a conversation.</p>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-fuchsia-300/30 bg-gradient-to-br from-[#0b0921] via-[#101d39] to-[#0e2b3e] p-5 shadow-2xl sm:p-8 md:p-12">
            <div className="relative grid min-w-0 items-start gap-8 lg:grid-cols-[1.05fr_.95fr]">
              <div className="min-w-0">
                <div aria-hidden="true" className="mb-5 grid h-20 w-20 place-items-center rounded-3xl border border-white/25 bg-white/10 text-2xl font-black text-white">SD</div>
                <p className="mb-4 text-sm font-semibold text-cyan-200">Talk. Create. Preview. Approve.</p>
                <h3 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">Tell your AI what to promote. Stay in control of what goes live.</h3>
                <p className="text-base leading-relaxed text-slate-200 md:text-lg">Designed for businesses, creators and marketing teams. Give Social Director an instruction, provide your product photos or videos, and review the campaign before approving it. A mobile-first standalone app and website are planned alongside an optional ChatGPT plugin. No ChatGPT subscription will be required to use the standalone service.</p>
                <div className="mt-6 flex flex-wrap gap-2" aria-label="Planned publishing platforms">
                  {['Instagram','Facebook','Threads','TikTok','YouTube','LinkedIn'].map(platform => <span key={platform} className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-2 text-sm text-white">{platform}</span>)}
                </div>
                <div className="mt-7 rounded-2xl border border-white/15 bg-black/25 p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-200">Development preview</p>
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-200">
                    <li>• Mobile campaign composer and photo/video preview</li>
                    <li>• Proceed, Revise and Start Over approval controls</li>
                    <li>• Passwordless account and test subscription groundwork</li>
                    <li>• Budget-gated AI caption and short-video storyboard code</li>
                  </ul>
                </div>
                <button type="button" onClick={() => onRequestService('ICA Social Director Early Access')} className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-white px-5 py-4 font-bold text-slate-950 transition hover:bg-cyan-100 sm:w-auto">Ask About Early Access</button>
              </div>
              <figure className="mx-auto w-full min-w-0 max-w-md rounded-[2rem] border border-white/25 bg-[#080c16] p-4 shadow-2xl sm:p-6">
                <figcaption className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 text-xs font-semibold text-slate-300"><span>Social Director AI</span><span className="text-cyan-200">Illustrative interface</span></figcaption>
                <div className="space-y-4 text-sm leading-relaxed">
                  <p className="rounded-2xl rounded-tl-sm bg-white/10 p-4 text-slate-100">What would you like to promote today?</p>
                  <p className="ml-6 rounded-2xl rounded-tr-sm border border-cyan-200/30 bg-cyan-500/10 p-4 text-cyan-50">Showcase my new clothing collection in a five-second video for Instagram and TikTok.</p>
                  <p className="rounded-2xl rounded-tl-sm bg-white/10 p-4 text-slate-100">Let's review the concept before anything goes live.</p>
                  <div className="rounded-2xl border border-white/15 bg-[#141a2a] p-4">
                    <div className="mb-3 flex aspect-video items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-slate-700 to-slate-950">
                      <div className="text-center"><span aria-hidden="true" className="mx-auto mb-2 grid h-12 w-12 place-items-center rounded-full border border-white/50 text-xl">▶</span><span className="text-xs text-slate-200">5-second storyboard concept</span></div>
                    </div>
                    <p className="font-bold text-white">Your campaign preview</p><p className="mt-1 text-xs text-slate-300">Instagram • TikTok · Not published</p>
                    <div className="mt-4 rounded-xl bg-white p-3 text-center font-bold text-slate-950">Proceed</div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs"><span className="rounded-lg border border-white/20 p-3 text-center">Revise</span><span className="rounded-lg border border-white/20 p-3 text-center">Start over</span></div>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-400">Concept illustration, not an interactive publishing demo or generated video.</p>
              </figure>
            </div>
            <div className="mt-10 border-t border-white/15 pt-8">
              <h3 className="mb-2 text-2xl font-bold text-white">Your AI creative department</h3>
              <p className="mb-5 text-sm leading-relaxed text-slate-300">Planned premium capabilities, subject to integration, testing and provider approval.</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ['AI Modeling Studio','Turn approved product imagery into virtual fashion concepts and outfit showcases.'],
                  ['Commercial Director','Plan short commercials, product reveals, motion, overlays and voiceovers.'],
                  ['Virtual Spokesperson','Develop consistent fictional or authorized brand presenters.'],
                  ['Website-to-Campaign','Prepare campaigns from verified product information and approved assets.'],
                  ['Auto Pilot and Seasonal Campaigns','Schedule approved campaigns in the cloud, even when the app is closed.'],
                  ['Analytics and Agency Workspaces','Optimize campaigns using authorized performance data and manage separate client brands.'],
                ].map(([title,desc]) => <article key={title} className="rounded-xl border border-white/10 bg-black/25 p-4"><h4 className="mb-2 font-bold text-white">{title}</h4><p className="text-sm leading-relaxed text-slate-300">{desc}</p></article>)}
              </div>
            </div>
            <div className="mt-10 border-t border-white/15 pt-8">
              <h3 className="mb-2 text-2xl font-bold">Planned subscription lineup</h3>
              <p className="mb-5 text-sm text-slate-300">Not available for purchase yet. Premium prices and AI media allowances are provisional.</p>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ['Basic','$10','One standard post per day per platform, AI campaign assistance and approval workflow.'],
                  ['Pro','$20','Unlimited standard posting subject to platform limits and fair use; planned video tools.'],
                  ['Masterclass','$49.99','Proposed premium AI creative studio with fashion, image-to-video and commercial generation.'],
                  ['Agency','$99.99','Proposed multi-client marketing workspace, creative tools and analytics.'],
                ].map(([title,price,desc]) => <article key={title} className="rounded-2xl border border-white/15 bg-white/[0.04] p-5"><h4 className="font-semibold text-cyan-100">{title}</h4><p className="my-3 text-3xl font-bold text-white">{price}<span className="text-sm font-normal text-slate-300"> / month</span></p><p className="text-sm leading-relaxed text-slate-200">{desc}</p></article>)}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-slate-300">Live account connections, automatic posting, AI-generated media, production billing, native downloads and full ChatGPT integration require further development and validation. Paid AI media generation is not unlimited.</p>
            </div>
          </div>
        </section>

        <div id="urban-director" className="scroll-mt-24 text-center max-w-4xl mx-auto mt-24 mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-300 mb-4">Live Production + AI Media SaaS</p>
          <h2 className="section-title mb-3">Urban Director Studio</h2>
          <p className="text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-amber-300 mb-6">
            Multi-Camera Director • AI Studio • Replay • Editing • Broadcast
          </p>
          <p className="section-subtitle">
            A cloud-connected production studio for phones, tablets, computers, capture devices, external audio, live switching,
            recording, replay, graphics, editing, broadcasting, and AI-generated media — all coordinated from one Director console.
          </p>
        </div>

        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-amber-300/25 bg-gradient-to-br from-stone-950 via-zinc-950 to-amber-950/25 p-8 md:p-12 shadow-2xl shadow-black/30"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(245,158,11,0.13),transparent_34%),radial-gradient(circle_at_82%_82%,rgba(255,255,255,0.06),transparent_34%)] pointer-events-none" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
            <div className="flex min-w-0 flex-col items-center text-center">
              <img
                src={URBAN_DIRECTOR_ICON_URL}
                alt="Urban Director Studio icon"
                className="mx-auto mb-6 h-36 w-36 md:h-44 md:w-44 rounded-[1.75rem] object-contain shadow-2xl shadow-amber-950/30"
              />
              <div className="inline-flex px-3 py-1 rounded-full border border-amber-300/25 bg-amber-300/10 text-xs font-semibold text-amber-100 mb-5">
                ICA SaaS • Live Production + AI Studio
              </div>
              <div className="mx-auto mb-6 w-full max-w-2xl rounded-2xl border border-cyan-300/40 bg-gradient-to-r from-cyan-950/70 via-slate-900/85 to-blue-950/70 p-5 shadow-xl shadow-cyan-950/30">
                <span className="inline-block rounded-full border border-cyan-300/40 bg-cyan-400/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">Featured technology • In development</span>
                <h4 className="mt-3 text-xl font-bold text-white md:text-2xl">Meta Ray-Ban smart glasses × Urban Director Studio</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-200 md:text-base">
                  Planned first-person camera integration: pair Meta glasses to your phone, join Director's secure camera session by QR code, and manage the production from your iPad or computer. Native glasses streaming is still in development and not yet available to customers.
                </p>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
                Run the production, create the media, and control the broadcast from one studio.
              </h3>
              <p className="text-amber-200 font-semibold tracking-wide mb-5">
                Director → Wireless Cameras → Preview → Program → Replay / Edit / AI
              </p>
              <p className="mx-auto max-w-2xl text-gray-300 leading-relaxed text-lg">
                Urban Director Studio gives one authorized Director a full production control room while camera operators join from compatible phones and tablets through secure camera links and QR workflows. Monitor sources in multiview, prepare Preview, switch Program, communicate with the crew, manage production audio, trigger graphics, record, build instant replays, edit media, control broadcast destinations, and create AI photos and short cinematic video from inside the same product.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {[
                  'Director Console',
                  'Wireless Phone + Tablet Cameras',
                  'QR / Secure Camera Join',
                  'Meta Smart Glasses Integration — In Development',
                  'Preview + Program Switching',
                  'Multiview',
                  'Crew Messaging',
                  'Walkie-Talkie Intercom',
                  'External Audio + Capture Devices',
                  'Master Audio',
                  'Graphics + Overlays',
                  'Program + ISO Recording',
                  'Instant Replay',
                  'Director Edit',
                  'Broadcast Destinations',
                  'Dedicated Live Viewer',
                  'AI Studio',
                  'AI Photo Templates',
                  '5-Second AI Motion',
                  '8-Second AI Movie Scenes + Audio',
                  'Save Generated Media',
                  'Account Login',
                ].map((item) => (
                  <span key={item} className="px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-gray-200">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={SCENEPILOT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center items-center px-7 py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold transition-all shadow-lg shadow-amber-950/20"
                >
                  Open Urban Director Studio
                </a>
                <a href="https://apps.apple.com/us/app/urban-director-studio/id6811694662" target="_blank" rel="noopener noreferrer" aria-label="Download Urban Director Studio on the App Store" style={{display:'inline-flex',padding:12,alignSelf:'center'}}><img src="/images/download-on-the-app-store.svg" alt="Download on the App Store" width="144" height="48" style={{display:'block',width:144,height:48}} /></a>
                <a
                  href="https://apps.apple.com/us/app/urban-director-studio/id6811694662"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Urban Director Studio for macOS on the App Store"
                  style={{display:'inline-flex',padding:12,alignSelf:'center',textDecoration:'none'}}
                >
                  <span style={{display:'inline-flex',alignItems:'center',justifyContent:'center',gap:9,width:144,height:48,boxSizing:'border-box',border:'1px solid rgba(255,255,255,.65)',borderRadius:8,background:'#080808',color:'#fff',boxShadow:'0 3px 8px rgba(0,0,0,.2)'}}>
                    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{flexShrink:0}}>
                      <rect x="3.25" y="4.5" width="17.5" height="12" rx="1.25" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M1.75 19.5h20.5l-1.5 1.2H3.25l-1.5-1.2Z" fill="currentColor" />
                    </svg>
                    <span style={{display:'flex',flexDirection:'column',lineHeight:1.1,textAlign:'left'}}>
                      <span style={{fontSize:9,fontWeight:600,letterSpacing:'.6px'}}>AVAILABLE FOR</span>
                      <strong style={{fontSize:18,fontWeight:600,letterSpacing:'-.3px'}}>macOS</strong>
                    </span>
                  </span>
                </a><a href="https://urbandirector.icomputeranything.com/windows" aria-label="Set up Urban Director Studio for Windows" style={{display:'inline-flex',padding:12,alignSelf:'center',textDecoration:'none'}}>
                  <span style={{display:'inline-flex',alignItems:'center',justifyContent:'center',gap:9,width:144,height:48,boxSizing:'border-box',border:'1px solid rgba(255,255,255,.65)',borderRadius:8,background:'#080808',color:'#fff',boxShadow:'0 3px 8px rgba(0,0,0,.2)'}}>
                    <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{flexShrink:0}}>
                      <path fill="currentColor" d="M2 4.25 10.5 3v8.5H2V4.25Zm10-1.45L22 1.4v10.1H12V2.8ZM2 12.75h8.5v8.5L2 20v-7.25Zm10 0h10v10.1l-10-1.4v-8.7Z"/>
                    </svg>
                    <span style={{display:'flex',flexDirection:'column',lineHeight:1.1,textAlign:'left'}}>
                      <span style={{fontSize:9,fontWeight:600,letterSpacing:'.6px'}}>AVAILABLE FOR</span>
                      <strong style={{fontSize:18,fontWeight:600,letterSpacing:'-.3px'}}>Windows</strong>
                    </span>
                  </span>
                </a>
              </div>

              <div className="mx-auto mt-5 w-full max-w-2xl rounded-xl border border-fuchsia-400/15 bg-fuchsia-400/[0.05] p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-fuchsia-200 mb-2">Director AI Studio</p>
                <p className="m-0 text-sm leading-relaxed text-gray-300">
                  Choose a creative template, add your photos, generate premium AI media, preview the result, save it, or send it into Director Edit. Generator/model routing stays automatic behind the scenes so the customer only chooses what they want to create.
                </p>
              </div>
            </div>

            <div className="order-first mx-auto grid w-full min-w-0 max-w-xl grid-cols-1 gap-4 self-start sm:grid-cols-2 lg:order-last lg:grid-cols-1" aria-label="Urban Director Studio screenshots">
              {urbanDirectorShots.map(([file, title, alt]) => (
                <UrbanDirectorShot key={file} file={file} title={title} alt={alt} />
              ))}

              {[
                {
                  src: '/images/urban-director/director-soundboard.jpg',
                  title: 'Director console · Soundboard',
                  alt: 'Actual Urban Director Studio soundboard with six colorful pads, microphone recording, volume and production controls',
                },
                {
                  src: '/images/urban-director/ai-studio.jpg',
                  title: 'AI Studio',
                  alt: 'Actual Urban Director Studio AI workspace showing creative templates, reference previews and generation controls',
                },
              ].map(({ src, title, alt }) => (
                <figure key={src} className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-black/45 p-4 text-center shadow-2xl">
                  <figcaption className="mb-4 flex flex-wrap items-center justify-center gap-2 border-b border-white/10 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                    <span>{title}</span>
                    <span className="text-amber-200">Actual studio screenshot</span>
                  </figcaption>
                  <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`View full ${title} screenshot`} className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
                    <img src={src} alt={alt} loading="lazy" decoding="async" className="h-auto w-full rounded-lg border border-white/10" />
                  </a>
                </figure>
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div
          id="software-pricing"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="mt-24 scroll-mt-28"
        >
          <div className="text-center max-w-4xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300 mb-4">Custom Software • Own What You Use</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">Stop renting software that does not fit your business.</h2>
            <blockquote className="mx-auto max-w-4xl rounded-2xl border border-cyan-300/25 bg-cyan-400/[0.07] px-6 py-6 md:px-8 md:py-7 text-xl md:text-2xl font-semibold italic leading-relaxed text-cyan-50 shadow-xl shadow-cyan-950/15">
              “Show me the app you’re paying a subscription for. I’ll build you your own custom version starting at $1,000 — yours to keep, with no monthly software subscription from I Computer Anything.”
            </blockquote>
            <div className="mt-7 space-y-4 text-left md:text-center text-gray-300 leading-relaxed text-base md:text-lg">
              <p>
                Maybe you are paying every month for scheduling, dispatch, inventory, customer management, forms, dashboards,
                invoicing, or another business tool — while only using a fraction of what it includes.
              </p>
              <p>
                Tell me which software you use now, what you pay for it, which features you actually need, and what you wish worked differently.
                I Computer Anything can build a custom alternative around your workflow instead of forcing your business into somebody else’s system.
              </p>
              <p className="font-bold text-white">
                Why rent software forever when you can own software built specifically for you?
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {[
              {
                title: 'Subscription-Free Custom Build',
                price: '$1,000+',
                description: 'A focused custom alternative built around the features you actually use in an existing app or service.',
                items: ['Core workflow rebuild', 'Your branding + interface', 'Responsive web experience', 'Built around your must-have features'],
              },
              {
                title: 'Business App',
                price: '$7,500–$12,000',
                description: 'A multi-feature business application prepared for mobile deployment.',
                items: ['Multiple workflows', 'User accounts', 'Notifications', 'App-store-ready build'],
              },
              {
                title: 'App + Backend + Dashboard',
                price: '$10,000–$18,000',
                description: 'A complete software system connecting users, backend services, and management tools.',
                items: ['Secure authentication', 'Cloud/backend services', 'Admin dashboard', 'API integrations'],
                featured: true,
              },
              {
                title: 'Advanced Custom Software',
                price: '$15,000–$30,000+',
                description: 'Operational software with advanced workflows, automation, media, or real-time features.',
                items: ['Complex workflows', 'Desktop + mobile options', 'Real-time functionality', 'Custom integrations'],
              },
              {
                title: 'Operations / Logistics Platform',
                price: '$20,000–$40,000+',
                description: 'Larger platforms for dispatch, routing, drivers, customers, tracking, and proof-of-service workflows.',
                items: ['Multi-role dashboards', 'Live operational data', 'Driver/mobile workflows', 'Custom business logic'],
              },
            ].map((plan) => (
              <article
                key={plan.title}
                className={`rounded-2xl border p-6 flex flex-col min-h-[330px] ${plan.featured
                  ? 'border-cyan-300/35 bg-cyan-400/[0.08] shadow-xl shadow-cyan-950/20'
                  : 'border-white/10 bg-white/[0.03]'}`}
              >
                <p className="text-sm font-bold text-white leading-snug">{plan.title}</p>
                <h3 className="text-2xl md:text-3xl font-extrabold text-cyan-300 mt-4 mb-4 tracking-tight">{plan.price}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{plan.description}</p>
                <ul className="mt-auto pt-6 space-y-2 text-sm text-gray-300">
                  {plan.items.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-cyan-300/15 bg-cyan-400/[0.05] p-6 text-gray-300 leading-relaxed">
            <strong className="text-white">Owned custom builds start at $1,000 and are quoted after scope.</strong>
            <span>
              {' '}There is no recurring software subscription from I Computer Anything for an owned custom build. Hosting, domains,
              Apple or Google developer accounts, SMS, maps, payment processing, AI services, and other third-party services are separate
              when required. Optional maintenance and future feature work can be quoted separately.
            </span>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <button
              type="button"
              onClick={() => onRequestService('Custom Software Development')}
              className="inline-flex justify-center items-center px-7 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-lg shadow-cyan-950/20"
            >
              Request Your Custom Version
            </button>
            <a
              href="#software"
              className="inline-flex justify-center items-center px-7 py-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-white font-semibold transition-all"
            >
              View ICA Software
            </a>
          </div>
        </motion.div>

      </div>

      {showUnifiedPreview && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="ICA Unified dashboard preview"
          onClick={() => setShowUnifiedPreview(false)}
        >
          <button
            type="button"
            onClick={() => setShowUnifiedPreview(false)}
            className="absolute right-4 top-4 md:right-8 md:top-8 z-10 rounded-full border border-white/20 bg-black/70 px-4 py-2 text-sm font-bold text-white"
          >
            Close ×
          </button>
          <img
            src={ICA_PREVIEW_URL}
            alt="Large ICA Unified dashboard preview"
            className="max-h-[92vh] max-w-[96vw] rounded-2xl border border-white/10 object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}

export default SoftwareShowcase
