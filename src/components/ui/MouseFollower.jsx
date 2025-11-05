import { useEffect, useRef } from 'react'
import { useMousePosition } from '../../utils/hooks'
import './MouseFollower.css'

const MouseFollower = () => {
  const cursorRef = useRef(null)
  const cursorDotRef = useRef(null)
  const mousePosition = useMousePosition()

  useEffect(() => {
    if (cursorRef.current && cursorDotRef.current) {
      cursorRef.current.style.left = `${mousePosition.x}px`
      cursorRef.current.style.top = `${mousePosition.y}px`
      
      cursorDotRef.current.style.left = `${mousePosition.x}px`
      cursorDotRef.current.style.top = `${mousePosition.y}px`
    }
  }, [mousePosition])

  useEffect(() => {
    const handleMouseEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.classList.add('cursor-hover')
      }
    }

    const handleMouseLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.classList.remove('cursor-hover')
      }
    }

    const interactiveElements = document.querySelectorAll('a, button, input, textarea, [role="button"]')
    
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    return () => {
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor"></div>
      <div ref={cursorDotRef} className="custom-cursor-dot"></div>
    </>
  )
}

export default MouseFollower
