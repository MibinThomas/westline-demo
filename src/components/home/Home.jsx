//src/components/home/Home.jsx
"use client";
import React from 'react'
import Projects from './Projects';
import WhyChooseUs from './WhyChooseUs';
import OverviewSection from './OverviewSection';
import FeaturedSection from './FeaturedSection';
import Banner from './Banner';
import Achievements from './Achievements';
import Portfolio from './Portfolio';
import Services from './Services';
import About from './About';
import ModernMinimalist from './ModernMinimalist';
import Hero from './Hero';

function Home() {
  return (
    <div>
      <Hero/>
      <ModernMinimalist/>
      <About/>
      <Services/>
      <WhyChooseUs/>
      <Portfolio/>
      <Projects/>
      <Achievements/>
      <OverviewSection/>
      <FeaturedSection/>
      <Banner/>
    </div>
  )
}

export default Home