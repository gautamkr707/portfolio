import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CloudBackground from './components/CloudBackground'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen relative bg-primary-light dark:bg-primary-dark transition-colors duration-300 text-gray-900 dark:text-gray-100 font-sans selection:bg-accent-light/30 dark:selection:bg-accent-dark/30">
        <CloudBackground />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Education />
          <Skills />
          <Projects />
          <Achievements />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
