import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Experience } from '@/components/sections/experience'
import { Explore } from '@/components/sections/explore'
import { Focus } from '@/components/sections/focus'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Focus />
      <Projects />
      <Explore />
      <Experience />
      <Contact />
    </>
  )
}
