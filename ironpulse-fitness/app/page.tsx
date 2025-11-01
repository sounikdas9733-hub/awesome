"use client"

import { useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import Trainers from './components/Trainers'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <About />
      <Programs />
      <Trainers />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  )
}
