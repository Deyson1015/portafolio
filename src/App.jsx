import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector('nav')
      if (window.scrollY > 100) {
        nav.classList.add('scrolled')
      } else {
        nav.classList.remove('scrolled')
      }

      // Update active section
      const sections = ['hero', 'about', 'skills', 'projects', 'contact']
      const scrollPosition = window.scrollY + 150

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    const handleSmoothScroll = (e) => {
      e.preventDefault()
      const targetId = e.target.getAttribute('href')
      const targetElement = document.querySelector(targetId)
      
      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        })
      }
    }

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll)
    
    // Add smooth scroll to nav links
    const navLinks = document.querySelectorAll('nav a[href^="#"]')
    navLinks.forEach(link => {
      link.addEventListener('click', handleSmoothScroll)
    })

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-on-scroll')
        }
      })
    }, observerOptions)

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.skill-card, .project-card, .section h2, .section p')
    animateElements.forEach(el => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      navLinks.forEach(link => {
        link.removeEventListener('click', handleSmoothScroll)
      })
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <nav>
        <ul>
          <li><a href="#hero" className={activeSection === 'hero' ? 'active' : ''}>Inicio</a></li>
          <li><a href="#about" className={activeSection === 'about' ? 'active' : ''}>Sobre mí</a></li>
          <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Habilidades</a></li>
          <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Proyectos</a></li>
          <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contacto</a></li>
        </ul>
      </nav>

      <section id="hero" className="hero">
        <h1>Deyson Urrego</h1>
        <p>
          Desarrollador Full Stack apasionado por crear experiencias digitales
          innovadoras, con un enfoque en el diseño de soluciones
          funcionales, eficientes y escalables. Me gusta trabajar en todas las
          capas del desarrollo, desde la lógica del backend hasta la experiencia de usuario en el frontend.</p>
        <a href="#projects" className="cta-button">Ver mis proyectos</a>
      </section>

      <section id="about" className="section about">
        <h2>Sobre mí</h2>
        <p>
          Soy un desarrollador con experiencia en tecnologías modernas como React, Node.js, Laravel, Python y bases de datos.
          Me apasiona resolver problemas complejos y crear soluciones elegantes que impacten positivamente
          en la vida de las personas.
        </p>
        <p>
          Mi enfoque se centra en escribir código limpio, mantenible y escalable, siempre siguiendo
          las mejores prácticas de la industria.
        </p>
      </section>

      <section id="skills" className="section skills">
        <h2>Habilidades</h2>
        <div className="skills-grid">
          <div className="skill-card animate-delay-1">
            <h3>Frontend</h3>
            <p>React, HTML5, CSS3, JavaScript (ES6+)</p>
          </div>
          <div className="skill-card animate-delay-2">
            <h3>Backend</h3>
            <p>Node.js, Express, Python, Django, Php, Laravel, Java REST APIs</p>
          </div>
          <div className="skill-card animate-delay-3">
            <h3>Bases de datos</h3>
            <p>MongoDB, MySQL, Redis</p>
          </div>
          <div className="skill-card animate-delay-1">
            <h3>Herramientas</h3>
            <p>Git, Docker, CI/CD, Testing, Postman, Sourcetree</p>
          </div>
        </div>
      </section>

      <section id="projects" className="section projects">
        <h2>Proyectos</h2>
        <div className="projects-grid">
          <div className="project-card animate-delay-1">
            <h3>Sistema Domótico</h3>
            <p>
              Plataforma para el control y monitoreo de dispositivos inteligentes en el hogar, diseñada
              para ofrecer a los usuarios una experiencia intuitiva y segura en la gestión de su entorno
              doméstico. Permite encender, apagar y programar dispositivos desde cualquier
              lugar, además de visualizar datos en tiempo real sobre consumo energético, con tecnologia
              de Machine Learning para optimizar el uso de energía de acuerdo a un pronostico.
            </p>
            <div className="tech-stack">
              <span className="tech-tag">Flask</span>
              <span className="tech-tag">Python</span>
              <span className="tech-tag">MySQL</span>
              <span className="tech-tag">Machine Learning</span>
            </div>
          </div>
          <div className="project-card animate-delay-2">
            <h3>Inventario en Laravel</h3>
            <p>
              Aplicación de gestión de inventario diseñada para optimizar el control y seguimiento de productos
              dentro de una organización. La plataforma permite registrar, actualizar y monitorear existencias
              en tiempo real, incorporando tecnologías avanzadas como escaneo de códigos de barras, alertas
              automáticas, notificaciones por correo electrónico y gestión de roles de usuario para garantizar
              la seguridad y trazabilidad de la información.

              Su objetivo principal es mejorar la eficiencia operativa y reducir errores en el manejo del
              inventario mediante una interfaz intuitiva, reportes detallados y un sistema de control que
              facilita la toma de decisiones.
            </p>
            <div className="tech-stack">
              <span className="tech-tag">Laravel</span>
              <span className="tech-tag">PHP</span>
              <span className="tech-tag">MySQL</span>
              <span className="tech-tag">AdminLTE</span>
            </div>
          </div>
          <div className="project-card animate-delay-3">
            <h3>Gestor de Tareas</h3>
            <p>
              Aplicación web desarrollada con Node.js y MongoDB para la gestión y seguimiento de tareas dentro de equipos de trabajo.
              El sistema permite crear, asignar, priorizar y monitorear tareas, ofreciendo un panel de control dashboard con estadísticas en tiempo real sobre el progreso general y el rendimiento de los usuarios.
              Cuenta con un sistema de autenticación y control de acceso basado en roles y permisos, que define claramente las acciones disponibles para cada tipo de usuario.
            </p>
            <div className="tech-stack">
              <span className="tech-tag">Node.js</span>
              <span className="tech-tag">Express</span>
              <span className="tech-tag">MongoDB</span>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Contacto</h2>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Nombre" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Mensaje" rows="5" required></textarea>
          <button type="submit">Enviar mensaje</button>
        </form>
      </section>
    </>
  )
}

export default App
