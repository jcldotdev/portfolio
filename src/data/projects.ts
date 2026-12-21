import type { ImageMetadata } from 'astro';

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
}

export interface Project {
  id: `proyecto-${string}`;
  title: string;
  description: string;
  technologies: string[];
  relatedTechnologies?: string[];
  featured?: boolean;
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  context?: string;
  features?: string[];
  technicalNotes?: string[];
  repository?: string;
  demo?: string;
}

export function getProjectSlug(id: Project['id']) {
  return id.slice('proyecto-'.length);
}

export const projects: Project[] = [
  {
    id: 'proyecto-gymbook',
    title: 'GymBook',
    description: 'Aplicación web para consultar y gestionar rutinas de entrenamiento.',
    technologies: ['Java', 'Spring Boot', 'JPA', 'JavaScript'],
    relatedTechnologies: ['SQL'],
    featured: true,
    context: 'Proyecto final de 1.º de DAW. Desarrollé la interfaz web y la API REST.',
    technicalNotes: [
      'Organicé el backend por capas y utilicé JPA para la persistencia relacional.',
      'La versión académica utiliza HTML, CSS y JavaScript modular en la interfaz.',
    ],
  },
  {
    id: 'proyecto-stem-farm',
    title: 'STEM Farm',
    description: 'Juego por turnos en el que gestionas los recursos y los animales de una granja y respondes a eventos aleatorios.',
    technologies: ['JavaScript'],
    context: 'Fue mi primer proyecto de programación con JavaScript.',
    technicalNotes: [
      'La versión original usa diálogos del navegador. La lógica del juego gestiona el estado de la granja entre turnos.',
    ],
  },
  {
    id: 'proyecto-cine',
    title: 'Cine',
    description: 'Caso de estudio sobre la gestión de un cine en dos entregas de DAW.',
    technologies: ['Java', 'UML', 'SQL'],
    technicalNotes: [
      'La aplicación Java trabaja la programación orientada a objetos, UML y las pruebas unitarias.',
      'La entrega de SQL es independiente y reúne el modelo relacional y las consultas estadísticas.',
    ],
  },
  {
    id: 'proyecto-rm-wiki',
    title: 'R&M Wiki',
    description: 'Wiki de personajes de Rick y Morty que obtiene sus datos de una API REST.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'REST'],
    features: [
      'Consultar el catálogo de personajes.',
      'Guardar personajes como favoritos.',
    ],
    technicalNotes: [
      'La interfaz solicita los datos de forma asíncrona, procesa la respuesta JSON y renderiza los resultados.',
    ],
  },
  {
    id: 'proyecto-frontend-gallery',
    title: 'Frontend Gallery',
    description: 'Selección de ejercicios de maquetación que muestra mi evolución desde el CSS nativo hasta el uso de Bootstrap y Tailwind.',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS'],
    technicalNotes: [
      'Los ejercicios exploran la maquetación adaptable con Flexbox y Grid.',
    ],
  },
];
