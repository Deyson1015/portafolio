import { 
  FaReact, FaNodeJs, FaPython, FaPhp, FaJava, FaHtml5, FaCss3Alt, 
  FaJs, FaGitAlt, FaDocker, FaDatabase, FaLaravel 
} from 'react-icons/fa'
import { 
  SiMongodb, SiMysql, SiExpress, SiDjango, SiRedis, SiPostman,
  SiFlask, SiTensorflow
} from 'react-icons/si'

// Importar imágenes desde assets
import domoticoImg from '../assets/domotico.webp'
import inventarioImg from '../assets/foto.webp'
import tareasImg from '../assets/gestor.png'

''
export const personalInfo = {
  name: 'Deyson Urrego',
  title: 'Desarrollador Full Stack',
  description: 'Desarrollador Full Stack apasionado por crear experiencias digitales innovadoras, con un enfoque en el diseño de soluciones funcionales, eficientes y escalables.',
  email: 'deysonurrego159@gmail.com',
  github: 'https://github.com/Deyson1015',
  linkedin: 'https://linkedin.com/in/deysonurrego',
}

export const skills = [
  {
    category: 'Frontend',
    icon: FaReact,
    technologies: [
      { name: 'React', icon: FaReact, level: 90 },
      { name: 'HTML5', icon: FaHtml5, level: 95 },
      { name: 'CSS3', icon: FaCss3Alt, level: 90 },
      { name: 'JavaScript', icon: FaJs, level: 90 },
    ]
  },
  {
    category: 'Backend',
    icon: FaNodeJs,
    technologies: [
      { name: 'Node.js', icon: FaNodeJs, level: 85 },
      { name: 'Express', icon: SiExpress, level: 85 },
      { name: 'Python', icon: FaPython, level: 80 },
      { name: 'Django', icon: SiDjango, level: 75 },
      { name: 'PHP', icon: FaPhp, level: 80 },
      { name: 'Laravel', icon: FaLaravel, level: 85 },
      { name: 'Java', icon: FaJava, level: 70 },
    ]
  },
  {
    category: 'Bases de datos',
    icon: FaDatabase,
    technologies: [
      { name: 'MongoDB', icon: SiMongodb, level: 85 },
      { name: 'MySQL', icon: SiMysql, level: 90 },
      { name: 'Redis', icon: SiRedis, level: 70 },
    ]
  },
  {
    category: 'Herramientas',
    icon: FaGitAlt,
    technologies: [
      { name: 'Git', icon: FaGitAlt, level: 90 },
      { name: 'Docker', icon: FaDocker, level: 75 },
      { name: 'Postman', icon: SiPostman, level: 85 },
    ]
  }
]

export const projects = [
  {
    id: 1,
    title: 'Sistema Domótico',
    description: 'Plataforma para el control y monitoreo de dispositivos inteligentes en el hogar, diseñada para ofrecer a los usuarios una experiencia intuitiva y segura en la gestión de su entorno doméstico.',
    longDescription: 'Permite encender, apagar y programar dispositivos desde cualquier lugar, además de visualizar datos en tiempo real sobre consumo energético, con tecnología de Machine Learning para optimizar el uso de energía de acuerdo a un pronóstico.',
    technologies: ['Flask', 'Python', 'MySQL', 'Machine Learning', 'TensorFlow'],
    techIcons: [SiFlask, FaPython, SiMysql, SiTensorflow],
    image: domoticoImg, // Imagen importada desde assets
    github: 'https://github.com/Naxl29/PROYECTO-ARDUINO',
    demo: null,
    featured: true
  },
  {
    id: 2,
    title: 'Inventario en Laravel',
    description: 'Aplicación de gestión de inventario diseñada para optimizar el control y seguimiento de productos dentro de una organización.',
    longDescription: 'La plataforma permite registrar, actualizar y monitorear existencias en tiempo real, incorporando tecnologías avanzadas como escaneo de códigos de barras, alertas automáticas, notificaciones por correo electrónico y gestión de roles de usuario.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'AdminLTE'],
    techIcons: [FaLaravel, FaPhp, SiMysql],
    image: inventarioImg, // Agrega aquí tu imagen cuando la tengas: import inventarioImg from '../assets/inventario.jpg'
    github: 'https://github.com/senacdattg/cdattg_asistence_web',
    demo: null,
    featured: true
  },
  {
    id: 3,
    title: 'Gestor de Tareas',
    description: 'Aplicación web desarrollada con Node.js y MongoDB para la gestión y seguimiento de tareas dentro de equipos de trabajo.',
    longDescription: 'El sistema permite crear, asignar, priorizar y monitorear tareas, ofreciendo un panel de control dashboard con estadísticas en tiempo real sobre el progreso general y el rendimiento de los usuarios.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
    techIcons: [FaNodeJs, SiExpress, SiMongodb, FaReact],
    image: tareasImg, // Agrega aquí tu imagen cuando la tengas: import tareasImg from '../assets/tareas.jpg'
    github: 'https://github.com/Naxl29/Gestor-de-tareas',
    demo: null,
    featured: false
  }
]

export const experience = [
  {
    id: 1,
    title: 'Desarrollador Full Stack',
    company: 'Tech Company',
    period: '2023 - Presente',
    description: 'Desarrollo de aplicaciones web usando React, Node.js y MongoDB. Implementación de APIs RESTful y optimización de rendimiento.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Docker']
  },
  {
    id: 2,
    title: 'Desarrollador Backend',
    company: 'Startup XYZ',
    period: '2022 - 2023',
    description: 'Desarrollo de servicios backend con Laravel y Python. Diseño de bases de datos y optimización de consultas.',
    technologies: ['Laravel', 'Python', 'MySQL', 'Redis']
  },
  {
    id: 3,
    title: 'Desarrollador Junior',
    company: 'Digital Agency',
    period: '2021 - 2022',
    description: 'Desarrollo de sitios web responsivos y aplicaciones con JavaScript y PHP. Mantenimiento de proyectos existentes.',
    technologies: ['JavaScript', 'PHP', 'HTML/CSS', 'MySQL']
  }
]
