import type { ImageMetadata } from 'astro';
import gymbookLibrary from '../assets/projects/gymbook/biblioteca-gymbook.png';
import gymbookCatalog from '../assets/projects/gymbook/catalogo.png';
import gymbookRoutine from '../assets/projects/gymbook/detalle.png';
import littlefarmDesktop from '../assets/projects/littlefarm/littlefarm-escritorio.png';
import littlefarmMarket from '../assets/projects/littlefarm/littlefarm-mercado.png';
import littlefarmWolf from '../assets/projects/littlefarm/littlefarm-lobo.png';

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
  repositoryLabel?: string;
  demo?: string;
}

export function getProjectSlug(id: Project['id']) {
  return id.slice('proyecto-'.length);
}

export const projects: Project[] = [
  {
    id: 'proyecto-gymbook',
    title: 'GymBook',
    description: 'Biblioteca de rutinas y catálogo de ejercicios con una nueva interfaz en React conectada a la API de Spring Boot del proyecto académico.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Java', 'Spring Boot', 'JPA'],
    relatedTechnologies: ['SQL', 'JavaScript'],
    featured: true,
    cover: {
      src: gymbookLibrary,
      alt: 'Logotipo naranja y título GYMBOOK sobre la biblioteca de rutinas, con buscador, filtro por días y tarjetas',
    },
    gallery: [
      {
        src: gymbookRoutine,
        alt: 'Rutina Torso/Pierna con selector de días y ejercicios del primer día',
      },
      {
        src: gymbookCatalog,
        alt: 'Catálogo de ejercicios con filtros de grupo muscular, tipo y dificultad',
      },
    ],
    context: 'GymBook nació como mi proyecto final de 1.º de DAW, con una interfaz en HTML, CSS y JavaScript y una API REST. La primera versión modernizada se centra en consultar rutinas y ejercicios.',
    features: [
      'Buscar rutinas por nombre, objetivo o autor, filtrar por días y alternar entre tarjetas y lista.',
      'Elegir un día de entrenamiento y desplegar las descripciones de sus ejercicios.',
      'Buscar ejercicios y combinar los filtros de grupo muscular, tipo y dificultad.',
    ],
    technicalNotes: [
      'El cliente en TypeScript consulta la API REST mediante Fetch. Spring Boot conserva la arquitectura por capas y JPA para la persistencia.',
      'La nueva interfaz realiza consultas de solo lectura y guarda los controles de la biblioteca en la URL para recuperarlos al volver del detalle.',
    ],
    repository: 'https://github.com/jcldotdev/gymbook',
    repositoryLabel: 'Ver código de la versión académica',
  },
  {
    id: 'proyecto-stem-farm',
    title: 'LittleFarm',
    description: 'Juego de gestión rural por turnos en el navegador. Cuida los animales de un cortijo andaluz, administra los recursos y compra mejoras para hacer crecer la granja.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    cover: {
      src: littlefarmDesktop,
      alt: 'LittleFarm en escritorio con el cortijo andaluz, los animales, los recursos y el diario de la granja',
    },
    gallery: [
      {
        src: littlefarmMarket,
        alt: 'Mercado de LittleFarm con mejoras como el silo, los juguetes y el refugio',
      },
      {
        src: littlefarmWolf,
        alt: 'Aviso de que ha aparecido un lobo, con tiempo restante y un botón para ahuyentarlo',
      },
    ],
    context: 'STEM Farm fue mi primer proyecto con JavaScript y se jugaba mediante cuadros de diálogo. LittleFarm conserva el ciclo de cuidado de animales y lo lleva a una interfaz adaptable con arte pixelado, guardado local y eventos como la visita del lobo.',
    features: [
      'Alimentar, jugar con los animales, limpiar el establo y curar a los que enferman. Cada acción válida cierra un día.',
      'Ganar oro y comprar mejoras permanentes en el mercado.',
      'Ahuyentar al lobo antes de que termine la cuenta atrás.',
    ],
    technicalNotes: [
      'Los módulos de JavaScript separan las reglas de los turnos, la interfaz y el guardado en localStorage.',
      'Las pruebas automatizadas cubren las reglas, la progresión, el guardado y el reloj del lobo.',
    ],
    repository: 'https://github.com/jcldotdev/little-farm',
    demo: 'https://jcldotdev.github.io/little-farm/',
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
