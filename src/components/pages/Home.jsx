import React, { useEffect, useRef, useState } from 'react'
import Hero from '../Hero'
import Ticker from '../Ticker'
import Stats from '../Stats'
import Features from '../Features'
import DashboardPreview from '../DashboardPreview'
import HowItWorks from '../HowItWorks'
import Testimonials from '../Testimonials'
import Pricing from '../Pricing'
import CTA from '../CTA'
import Footer from '../Footer'

export default function Home({ onSignup, showToast }) {
  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <Hero onSignup={onSignup} />
      <Ticker />
      <Stats />
      <Features />
      <DashboardPreview />
      <HowItWorks />
      <Testimonials />
      <Pricing onSignup={onSignup} />
      <CTA onSignup={onSignup} />
      <Footer />
    </main>
  )
}
