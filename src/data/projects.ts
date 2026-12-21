export interface Project {
  title: string;
  description: string;
  technologies: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'GymBook',
    description: 'Aplicación web para consultar y gestionar rutinas de entrenamiento. Desarrollé la interfaz y la API REST como proyecto final de 1.º de DAW.',
    technologies: ['Java', 'Spring Boot', 'JPA', 'JavaScript'],
    featured: true,
  },
  {
    title: 'STEM Farm',
    description: 'Juego por turnos en el que gestionas los recursos y los animales de una granja y respondes a eventos aleatorios.',
    technologies: ['JavaScript'],
  },
  {
    title: 'Cine',
    description: 'Dos trabajos independientes sobre la gestión de un cine. Uno aborda la programación orientada a objetos y el otro, el modelo relacional y las consultas estadísticas.',
    technologies: ['Java', 'UML', 'SQL'],
  },
  {
    title: 'R&M Wiki',
    description: 'Wiki que permite consultar personajes y guardar favoritos. Los datos se obtienen de una API REST y se muestran de forma dinámica.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'REST'],
  },
  {
    title: 'Frontend Gallery',
    description: 'Selección de ejercicios de maquetación que muestra mi evolución desde el CSS nativo hasta el uso de Bootstrap y Tailwind.',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS'],
  },
];
