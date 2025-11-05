import { useState } from 'react'
import SectionTitle from '../ui/SectionTitle'
import Button from '../ui/Button'
import Card from '../ui/Card'
import { FaEnvelope, FaUser, FaPaperPlane, FaGithub, FaLinkedin } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    
    // Simulación de envío
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      
      setTimeout(() => {
        setStatus('')
      }, 3000)
    }, 1500)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <SectionTitle subtitle="¿Tienes un proyecto en mente?">
          Contacto
        </SectionTitle>

        <div className="contact-content">
          <div className="contact-info">
            <Card className="info-card" glow>
              <h3 className="info-title">Hablemos</h3>
              <p className="info-description">
                Estoy siempre abierto a nuevas oportunidades y colaboraciones. 
                Si tienes un proyecto interesante o simplemente quieres saludar, 
                no dudes en contactarme.
              </p>

              <div className="contact-methods">
                <a href="mailto:tu-email@ejemplo.com" className="contact-method">
                  <div className="method-icon">
                    <FaEnvelope />
                  </div>
                  <div className="method-info">
                    <span className="method-label">Email</span>
                    <span className="method-value">deysonurrego159@gmail.com</span>
                  </div>
                </a>

                <a href="https://github.com/Deyson1015" target="_blank" rel="noopener noreferrer" className="contact-method">
                  <div className="method-icon">
                    <FaGithub />
                  </div>
                  <div className="method-info">
                    <span className="method-label">GitHub</span>
                    <span className="method-value">@Deyson1015</span>
                  </div>
                </a>

                <a href="https://linkedin.com/in/deysonurrego" target="_blank" rel="noopener noreferrer" className="contact-method">
                  <div className="method-icon">
                    <FaLinkedin />
                  </div>
                  <div className="method-info">
                    <span className="method-label">LinkedIn</span>
                    <span className="method-value">@deysonurrego</span>
                  </div>
                </a>
              </div>
            </Card>
          </div>

          <Card className="contact-form-card" glow>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">
                  <FaUser /> Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  <FaEnvelope /> Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  <FaPaperPlane /> Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Cuéntame sobre tu proyecto..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <Button 
                variant="primary" 
                size="large" 
                icon={<FaPaperPlane />}
                className={`submit-btn ${status}`}
              >
                {status === 'sending' ? 'Enviando...' : status === 'success' ? '¡Enviado!' : 'Enviar mensaje'}
              </Button>

              {status === 'success' && (
                <div className="success-message">
                  <div className="success-icon">✓</div>
                  <p>¡Mensaje enviado con éxito! Te responderé pronto.</p>
                </div>
              )}
            </form>
          </Card>
        </div>
      </div>

      <footer className="footer">
        <p>
          &copy; 2025 <span>Deyson Urrego</span>. Hecho con y React
        </p>
      </footer>
    </section>
  )
}

export default Contact
