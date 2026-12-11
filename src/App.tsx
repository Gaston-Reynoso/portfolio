import { useCallback, useState } from "react"
import About from "./components/About"
import Contact from "./components/Contact"
import Education from "./components/Education"
import Footer from "./components/Footer"
import Hero from "./components/Hero/Hero"
import Loader from "./components/Loader"
import Navbar from "./components/Navbar"
import Presentation from "./components/Presentation"
import Projects from "./components/Projects"
import Reveal from "./components/Reveal"
import Stack from "./components/Stack"

function App() {
  const [isIntroDone, setIsIntroDone] = useState(false)
  const finishIntro = useCallback(() => setIsIntroDone(true), [])

  return (
    <>
      <Loader onFinish={finishIntro} />
      <Navbar />
      <main>
        <Reveal>
          <Hero isLive={isIntroDone} />
        </Reveal>
        <Reveal>
          <Presentation />
        </Reveal>
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Stack />
        </Reveal>
        <Reveal>
          <Education />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
    </>
  )
}

export default App
