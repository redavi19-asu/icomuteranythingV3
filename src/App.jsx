import React, { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Navigation from './components/Navigation'
import Hero from './components/sections/Hero'
import WhatWeDo from './components/sections/WhatWeDo'
import HowItWorks from './components/sections/HowItWorks'
import WhyChooseUs from './components/sections/WhyChooseUs'
import SoftwareShowcase from './components/sections/SoftwareShowcase'
import FeaturedProducts from './components/sections/FeaturedProducts'
import ICAProjects from './components/sections/ICAProjects'
import Opportunities from './components/sections/Opportunities'
import MeetTheLeadTech from './components/sections/MeetTheLeadTech'
import WhoItFor from './components/sections/WhoItFor'
import FinalCTA from './components/sections/FinalCTA'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import GlobalCinematicBackground from './components/effects/GlobalCinematicBackground'
import IntroLoaderOverlay, { introDuration } from './components/effects/IntroLoaderOverlay'
import RequestServiceOverlay from './components/RequestServiceOverlay'
import MasterPortal from './master/MasterPortal'
import './master/master.css'
import './master/master-facelift.css'

function App() {
  const isMasterRoute = window.location.pathname.startsWith('/master')

  const [activeSection, setActiveSection] = useState('hero')
  const [introVisible, setIntroVisible] = useState(true)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [isRequestServiceOpen, setIsRequestServiceOpen] = useState(false)
  const [requestServicePreset, setRequestServicePreset] = useState('')
  const { scrollY } = useScroll()

  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.8])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const setMotionPreference = () => setReduceMotion(mediaQuery.matches)
    setMotionPreference()
    mediaQuery.addEventListener('change', setMotionPreference)

    const loaderDuration = mediaQuery.matches ? introDuration.reduced : introDuration.standard
    const timer = window.setTimeout(() => setIntroVisible(false), loaderDuration)

    const handleScroll = () => {
      const sections = ['hero', 'opportunities', 'what-we-do', 'how-it-works', 'why-choose-us', 'software', 'software-pricing', 'ica-projects', 'meet-the-lead-tech', 'who-it-for', 'final-cta']
      for (let section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 2) setActiveSection(section)
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.clearTimeout(timer)
      mediaQuery.removeEventListener('change', setMotionPreference)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  if (isMasterRoute) {
    return <MasterPortal />
  }

  const openRequestService = (service = '') => {
    setRequestServicePreset(service)
    setIsRequestServiceOpen(true)
  }

  return (
    <div className="bg-dark-950 text-white overflow-x-hidden relative">
      <GlobalCinematicBackground activeSection={activeSection} reduceMotion={reduceMotion} />
      <div className={`relative z-10 ${introVisible ? 'invisible pointer-events-none' : 'visible'}`}>
        <Navigation activeSection={activeSection} onRequestService={() => openRequestService()} />
        <motion.div style={{ opacity: heroOpacity }}><Hero /></motion.div>
        <FeaturedProducts />
        <Opportunities />
        <WhatWeDo onRequestService={() => openRequestService()} />
        <HowItWorks onRequestService={() => openRequestService()} />
        <WhyChooseUs />
        <SoftwareShowcase onRequestService={openRequestService} />
        <ICAProjects onRequestService={openRequestService} />
        <MeetTheLeadTech />
        <WhoItFor />
        <FinalCTA onRequestService={() => openRequestService()} />
        <Footer />
      </div>
      <IntroLoaderOverlay visible={introVisible} reduceMotion={reduceMotion} />
      {!introVisible && <CookieBanner />}
      <RequestServiceOverlay
        isOpen={isRequestServiceOpen}
        initialService={requestServicePreset}
        onClose={() => setIsRequestServiceOpen(false)}
      />
    </div>
  )
}

export default App
