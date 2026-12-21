export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  relatedTechnologies?: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'proyecto-gymbook',
    title: 'GymBook',
    description: 'Aplicación web para consultar y gestionar rutinas de entrenamiento. Desarrollé la interfaz y la API REST como proyecto final de 1.º de DAW.',
    technologies: ['Java', 'Spring Boot', 'JPA', 'JavaScript'],
    relatedTechnologies: ['SQL'],
    featured: true,
  },
  {
    id: 'proyecto-stem-farm',
    title: 'STEM Farm',
    description: 'Juego por turnos en el que gestionas los recursos y los animales de una granja y respondes a eventos aleatorios.',
    technologies: ['JavaScript'],
  },
  {
    id: 'proyecto-cine',
    title: 'Cine',
    description: 'Dos trabajos independientes sobre la gestión de un cine. Uno aborda la programación orientada a objetos y el otro, el modelo relacional y las consultas estadísticas.',
    technologies: ['Java', 'UML', 'SQL'],
  },
  {
    id: 'proyecto-rm-wiki',
    title: 'R&M Wiki',
    description: 'Wiki que permite consultar personajes y guardar favoritos. Los datos se obtienen de una API REST y se muestran de forma dinámica.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'REST'],
  },
  {
    id: 'proyecto-frontend-gallery',
    title: 'Frontend Gallery',
    description: 'Selección de ejercicios de maquetación que muestra mi evolución desde el CSS nativo hasta el uso de Bootstrap y Tailwind.',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS'],
  },
];
