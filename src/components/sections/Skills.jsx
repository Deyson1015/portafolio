import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'
import { skills } from '../../data/data'
import './Skills.css'

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <SectionTitle subtitle="Tecnologías con las que trabajo">
          Habilidades
        </SectionTitle>

        <div className="skills-grid">
          {skills.map((skillGroup, index) => {
            const CategoryIcon = skillGroup.icon
            return (
              <Card key={index} className="skill-category-card" hover glow>
                <div className="category-header">
                  <div className="category-icon-wrapper">
                    <CategoryIcon className="category-icon" />
                  </div>
                  <h3 className="category-title">{skillGroup.category}</h3>
                </div>

                <div className="technologies-list">
                  {skillGroup.technologies.map((tech, techIndex) => {
                    const TechIcon = tech.icon
                    return (
                      <div key={techIndex} className="technology-item">
                        <div className="tech-info">
                          <TechIcon className="tech-icon" />
                          <span className="tech-name">{tech.name}</span>
                        </div>
                        <div className="skill-bar">
                          <div 
                            className="skill-bar-fill"
                            style={{ 
                              width: `${tech.level}%`,
                              animationDelay: `${techIndex * 0.1}s`
                            }}
                          >
                            <span className="skill-percentage">{tech.level}%</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
