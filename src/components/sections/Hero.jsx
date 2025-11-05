import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from 'react-icons/fa'
import Button from '../ui/Button'
import ParticlesBackground from '../ui/ParticlesBackground'
import { useTypingEffect } from '../../utils/hooks'
import './Hero.css'

const Hero = () => {
  const typedText = useTypingEffect('Desarrollador Full Stack', 100)

  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToAbout = () => {
    const element = document.getElementById('about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <ParticlesBackground />
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-particles"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Hola, soy <span className="name-highlight">Deyson Urrego</span>
          </h1>
          <h2 className="hero-subtitle">
            <span className="typing-text">{typedText}</span>
          </h2>
          <p className="hero-description">
            Desarrollador Full Stack apasionado por crear experiencias digitales
            innovadoras, con un enfoque en el diseño de soluciones
            funcionales, eficientes y escalables.
          </p>

          <div className="hero-buttons">
            <Button 
              variant="primary" 
              size="large"
              onClick={scrollToProjects}
            >
              Ver proyectos
            </Button>
            <Button 
              variant="outline" 
              size="large"
              href="#contact"
            >
              Contáctame
            </Button>
          </div>

          <div className="hero-social">
            <a href="https://github.com/Deyson1015" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/deysonurrego" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="mailto:deysonurrego159@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-container">
            <div className="image-glow"></div>
            <div className="profile-placeholder">
              <span>DU</span>
            </div>
          </div>
        </div>
      </div>

      <button className="scroll-indicator" onClick={scrollToAbout} aria-label="Scroll down">
        <FaArrowDown />
      </button>
    </section>
  )
}

export default Hero
