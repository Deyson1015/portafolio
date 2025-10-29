import './App.css'

function App() {
  return (
    <>
      <nav>
        <ul>
          <li><a href="#hero">Inicio</a></li>
          <li><a href="#about">Sobre mí</a></li>
          <li><a href="#skills">Habilidades</a></li>
          <li><a href="#projects">Proyectos</a></li>
          <li><a href="#contact">Contacto</a></li>
        </ul>
      </nav>

      <section id="hero" className="hero">
        <h1>Deyson Urrego</h1>
        <p>Desarrollador Full Stack apasionado por crear experiencias digitales innovadoras</p>
        <a href="#projects" className="cta-button">Ver mis proyectos</a>
      </section>

      <section id="about" className="section about">
        <h2>Sobre mí</h2>
        <p>
          Soy un desarrollador con experiencia en tecnologías modernas como React, Node.js y bases de datos.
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
          <div className="skill-card">
            <h3>Frontend</h3>
            <p>React, Vue.js, HTML5, CSS3, JavaScript (ES6+), TypeScript</p>
          </div>
          <div className="skill-card">
            <h3>Backend</h3>
            <p>Node.js, Express, Python, Django, REST APIs, GraphQL</p>
          </div>
          <div className="skill-card">
            <h3>Bases de datos</h3>
            <p>MongoDB, PostgreSQL, MySQL, Redis</p>
          </div>
          <div className="skill-card">
            <h3>Herramientas</h3>
            <p>Git, Docker, AWS, CI/CD, Testing (Jest, Cypress)</p>
          </div>
        </div>
      </section>

      <section id="projects" className="section projects">
        <h2>Proyectos</h2>
        <div className="projects-grid">
          <div className="project-card">
            <h3>E-commerce Platform</h3>
            <p>Plataforma de comercio electrónico completa con carrito de compras, pagos y panel de administración.</p>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">Node.js</span>
              <span className="tech-tag">MongoDB</span>
              <span className="tech-tag">Stripe</span>
            </div>
          </div>
          <div className="project-card">
            <h3>Task Management App</h3>
            <p>Aplicación de gestión de tareas con colaboración en tiempo real y notificaciones.</p>
            <div className="tech-stack">
              <span className="tech-tag">Vue.js</span>
              <span className="tech-tag">Firebase</span>
              <span className="tech-tag">Vuex</span>
            </div>
          </div>
          <div className="project-card">
            <h3>Weather Dashboard</h3>
            <p>Dashboard meteorológico con pronósticos detallados y visualizaciones interactivas.</p>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">D3.js</span>
              <span className="tech-tag">OpenWeather API</span>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Contacto</h2>
        <p>¿Interesado en trabajar juntos? ¡Hablemos!</p>
        <form className="contact-form">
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
