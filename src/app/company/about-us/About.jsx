import Banner from '@/src/components/about-us/Banner'
import Features from '@/src/components/about-us/Features'
import Hero from '@/src/components/about-us/Hero'
import MissionVision from '@/src/components/about-us/MissionVision'
import Overview from '@/src/components/about-us/Overview'
import WhoWeAre from '@/src/components/about-us/WhoWeAre'
import React from 'react'

function About() {
  return (
    <div>
        <Hero/>
        <Overview/>
        <WhoWeAre/>
        <Features/>
        <MissionVision/>
        <Banner/>
    </div>
  )
}

export default About