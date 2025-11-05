import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'
import Stats from '../ui/Stats'
import { FaCode, FaRocket, FaLightbulb, FaUsers } from 'react-icons/fa'
import './About.css'

const About = () => {
  const highlights = [
    {
      icon: <FaCode />,
      title: 'Código Limpio',
      description: 'Enfoque en escribir código mantenible y escalable'
    },
    {
      icon: <FaRocket />,
      title: 'Innovación',
      description: 'Siempre aprendiendo nuevas tecnologías'
    },
    {
      icon: <FaLightbulb />,
      title: 'Resolución de Problemas',
      description: 'Soluciones creativas para desafíos complejos'
    },
    {
      icon: <FaUsers />,
      title: 'Trabajo en Equipo',
      description: 'Colaboración efectiva y comunicación clara'
    }
  ]

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <SectionTitle subtitle="Conoce más sobre mí">
          Sobre mí
        </SectionTitle>

        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              Soy un <strong>desarrollador Full Stack</strong> con experiencia en tecnologías modernas como 
              React, Node.js, Laravel, Python y bases de datos. Me apasiona resolver problemas complejos 
              y crear soluciones elegantes que impacten positivamente en la vida de las personas.
            </p>
            <p className="about-paragraph">
              Mi enfoque se centra en escribir código limpio, mantenible y escalable, siempre siguiendo
              las mejores prácticas de la industria. Me gusta trabajar en todas las capas del desarrollo, 
              desde la lógica del backend hasta la experiencia de usuario en el frontend.
            </p>
            <p className="about-paragraph">
              Actualmente, estoy enfocado en expandir mis habilidades en arquitectura de software,
              microservicios y tecnologías cloud, siempre buscando mejorar mis habilidades y 
              mantenerme actualizado con las últimas tendencias tecnológicas.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((item, index) => (
              <Card key={index} className="highlight-card" hover glow>
                <div className="highlight-icon">{item.icon}</div>
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-description">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <Stats />
      </div>
    </section>
  )
}

export default About
