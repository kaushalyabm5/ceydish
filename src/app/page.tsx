import ContactCTA from '@/components/ContactCTA'
import Experiences from '@/components/Experiences'
import Facilities from '@/components/Facilities'
import FAQ from '@/components/FAQ'
import Gallery from '@/components/Gallery'
import HomeHero from '@/components/HomeHero'
import OurStory from '@/components/OurStory'
import Reviews from '@/components/Reviews'
import React from 'react'

const page = () => {
  return (
    <div>
      <HomeHero />
      <OurStory />
      <Facilities />
      <Experiences />
      <Gallery />
      <Reviews />
      <FAQ />
      <ContactCTA />
    </div>
  )
}

export default page