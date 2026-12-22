import { Hero } from '@/components/sections/hero'
import { Work } from '@/components/sections/work'
import { About } from '@/components/sections/about'
import { NextChapter } from '@/components/sections/next-chapter'
import { Approach } from '@/components/sections/approach'
import { Expertise } from '@/components/sections/expertise'
import { Journey } from '@/components/sections/journey'
import { JournalPreview } from '@/components/sections/journal-preview'
import { Contact } from '@/components/sections/contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <NextChapter />
      <Approach />
      <Expertise />
      <Journey />
      <JournalPreview />
      <Contact />
    </>
  )
}
