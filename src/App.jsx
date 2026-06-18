import { Toaster } from "react-hot-toast";

import SectionIndicator from "./components/SectionIndicator";
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact'
import Footer from './components/Footer.jsx'

import BackToTop from "./components/BackToTop"

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#18181b",
            color: "#fff",
            borderRadius: "12px",
          },
        }}
      />

      <SectionIndicator />
      <BackToTop />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}

export default App