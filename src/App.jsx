import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'
import MouseFollower from './components/ui/MouseFollower'
import ScrollToTop from './components/ui/ScrollToTop'
import AnimatedBlob from './components/ui/AnimatedBlob'
import LoadingScreen from './components/ui/LoadingScreen'

function App() {
  return (
    <>
      <LoadingScreen />
      <AnimatedBlob />
      <MouseFollower />
      <ScrollToTop />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  )
}

export default App
