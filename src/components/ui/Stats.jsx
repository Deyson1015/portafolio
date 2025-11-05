import { useState, useEffect } from 'react'
import './Stats.css'

const Stats = () => {
  const [stats, setStats] = useState([
    { label: 'Proyectos Completados', value: 0, target: 12, suffix: '+' },
    { label: 'Tecnologías', value: 0, target: 12, suffix: '+' },
    { label: 'Años de Experiencia', value: 0, target: 1, suffix: '+' },
  ])

  useEffect(() => {
    const duration = 2000 // 2 seconds
    const steps = 60
    const interval = duration / steps

    const timers = stats.map((stat, index) => {
      const increment = stat.target / steps
      let current = 0

      return setInterval(() => {
        current += increment
        if (current >= stat.target) {
          current = stat.target
          clearInterval(timers[index])
        }

        setStats(prevStats => {
          const newStats = [...prevStats]
          newStats[index] = { ...newStats[index], value: Math.floor(current) }
          return newStats
        })
      }, interval)
    })

    return () => timers.forEach(timer => clearInterval(timer))
  }, [])

  return (
    <div className="stats-container">
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="stat-value">
              {stat.value}{stat.suffix}
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stats
