import { useState } from 'react'
import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa'
import { projects } from '../../data/data'
import './Projects.css'

const Projects = () => {
  const [filter, setFilter] = useState('all')

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.featured)

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <SectionTitle subtitle="Algunos de mis trabajos recientes">
          Proyectos
        </SectionTitle>

        <div className="projects-filter">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Todos
          </button>
          <button 
            className={`filter-btn ${filter === 'featured' ? 'active' : ''}`}
            onClick={() => setFilter('featured')}
          >
            Destacados
          </button>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="project-card" hover glow>
              {project.featured && (
                <div className="featured-badge">
                  <FaStar /> Destacado
                </div>
              )}

              <div className="project-image">
                {project.image ? (
                  <div className="image-wrapper">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="project-img"
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.nextElementSibling.style.display = 'flex'
                      }}
                    />
                    <div className="image-placeholder" style={{ display: 'none' }}>
                      <span className="project-number">#{project.id.toString().padStart(2, '0')}</span>
                    </div>
                    <div className="image-overlay">
                      <div className="overlay-content">
                        <FaExternalLinkAlt className="overlay-icon" />
                        <span>Ver proyecto</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="image-placeholder">
                    <span className="project-number">#{project.id.toString().padStart(2, '0')}</span>
                  </div>
                )}
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                {project.longDescription && (
                  <p className="project-long-description">{project.longDescription}</p>
                )}

                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-badge">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <Button 
                      variant="ghost" 
                      size="small" 
                      icon={<FaGithub />}
                      href={project.github}
                    >
                      Código
                    </Button>
                  )}
                  {project.demo && (
                    <Button 
                      variant="outline" 
                      size="small" 
                      icon={<FaExternalLinkAlt />}
                      href={project.demo}
                    >
                      Demo
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
