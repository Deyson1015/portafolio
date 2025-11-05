import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'
import { FaBriefcase, FaCalendar } from 'react-icons/fa'
import { experience } from '../../data/data'
import './Experience.css'

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <SectionTitle subtitle="Mi trayectoria profesional">
          Experiencia
        </SectionTitle>

        <div className="timeline">
          {experience.map((exp, index) => (
            <div key={exp.id} className="timeline-item" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="timeline-marker"></div>
              <Card className="experience-card" hover glow>
                <div className="experience-header">
                  <div className="experience-icon">
                    <FaBriefcase />
                  </div>
                  <div className="experience-info">
                    <h3 className="experience-title">{exp.title}</h3>
                    <p className="experience-company">{exp.company}</p>
                    <p className="experience-period">
                      <FaCalendar /> {exp.period}
                    </p>
                  </div>
                </div>

                <p className="experience-description">{exp.description}</p>

                <div className="experience-tech">
                  {exp.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="exp-tech-badge">{tech}</span>
                  ))}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
