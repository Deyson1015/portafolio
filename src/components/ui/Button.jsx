import './Button.css'

const Button = ({ children, variant = 'primary', size = 'medium', icon, onClick, href, className = '' }) => {
  const buttonClass = `btn btn-${variant} btn-${size} ${className}`

  if (href) {
    return (
      <a href={href} className={buttonClass}>
        {icon && <span className="btn-icon">{icon}</span>}
        {children}
      </a>
    )
  }

  return (
    <button className={buttonClass} onClick={onClick}>
      {icon && <span className="btn-icon">{icon}</span>}
      {children}
    </button>
  )
}

export default Button
