import type { ImageMetadata } from 'astro';
import gymbookLibrary from '../assets/projects/gymbook/biblioteca-gymbook.png';
import gymbookCatalog from '../assets/projects/gymbook/catalogo.png';
import gymbookRoutine from '../assets/projects/gymbook/detalle.png';
import littlefarmDesktop from '../assets/projects/littlefarm/littlefarm-escritorio.png';
import littlefarmMarket from '../assets/projects/littlefarm/littlefarm-mercado.png';
import littlefarmWolf from '../assets/projects/littlefarm/littlefarm-lobo.png';
import cineListings from '../assets/projects/cine/cartelera-escritorio.png';
import cineBooking from '../assets/projects/cine/reserva-escritorio.png';
import rmWikiCatalog from '../assets/projects/rm-wiki/catalogo-escritorio.png';
import rmWikiCharacter from '../assets/projects/rm-wiki/ficha-escritorio.png';
import frontendGalleryCover from '../assets/projects/frontend-gallery/portada.webp';
import barlovento from '../assets/projects/frontend-gallery/barlovento-tarjeta.webp';
import nomadaCoworking from '../assets/projects/frontend-gallery/nomada-coworking-tarjeta.webp';
import biciclo from '../assets/projects/frontend-gallery/biciclo-tarjeta.webp';

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

export interface Project {
  id: `proyecto-${string}`;
  title: string;
  description: string;
  technologies: string[];
  relatedTechnologies?: string[];
  featured?: boolean;
  cover?: ProjectImage;
  coverPosition?: string;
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
    description: 'Aplicación Java de gestión de un cine y simulación web interactiva de cartelera y reservas. Reúne Programación, Entornos de Desarrollo y Bases de Datos de 1.º de DAW.',
    technologies: ['Java', 'Maven', 'JUnit', 'SQL', 'UML', 'HTML', 'CSS', 'JavaScript'],
    cover: {
      src: cineListings,
      alt: 'Cartelera de Cine en escritorio con La ciudad de las horas destacada y tres películas con sus horarios',
    },
    gallery: [
      {
        src: cineBooking,
        alt: 'Plano de 200 butacas con cuatro plazas reservadas y dos marcadas para liberar',
      },
    ],
    context: 'La versión modernizada unifica tres entregas de 1.º de DAW. Programación aportó la aplicación de consola, Entornos de Desarrollo documentó y probó el dominio, y Bases de Datos modeló la venta de entradas y las consultas de ocupación y ventas.',
    features: [
      'La aplicación Java permite programar proyecciones y gestionar reservas en la consola, con un plano de butacas por sesión.',
      'La demo web permite consultar la cartelera, elegir una sesión, reservar varias butacas y liberar parte o toda la reserva. La simulación se ejecuta en el navegador y se reinicia al recargar la página.',
    ],
    technicalNotes: [
      'El modelo orientado a objetos separa cine, salas, películas, proyecciones, clientes y butacas. El diagrama de clases UML y el Javadoc documentan el dominio.',
      'El diagrama entidad-relación (E/R), el modelo relacional y los scripts SQL para MySQL forman un trabajo independiente. Java guarda las reservas en memoria y la demo simula las suyas en el navegador a partir de datos iniciales exportados desde Java.',
      'El proyecto incluye 46 pruebas automatizadas. Maven ejecuta 39 pruebas JUnit del dominio Java y Node.js ejecuta 7 pruebas de la simulación web.',
    ],
    repository: 'https://github.com/jcldotdev/cine',
    demo: 'https://jcldotdev.github.io/cine/',
  },
  {
    id: 'proyecto-rm-wiki',
    title: 'R&M Wiki',
    description: 'Catálogo de personajes de Rick y Morty que consume una API REST, con filtros combinables, paginación y favoritos persistentes en el navegador.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'API REST'],
    cover: {
      src: rmWikiCatalog,
      alt: 'Catálogo de R&M Wiki en escritorio con el portal verde, los filtros y la primera fila de personajes',
    },
    gallery: [
      {
        src: rmWikiCharacter,
        alt: 'Ficha de Rick Sanchez con su retrato, origen, última ubicación y botón para añadirlo a favoritos',
      },
    ],
    context: 'La versión modernizada parte de una entrega académica y conecta el recorrido completo del catálogo con la API. Es un proyecto no oficial. Los datos y los retratos proceden de The Rick and Morty API.',
    features: [
      'Buscar personajes por nombre o ID y combinar filtros por estado y especie.',
      'Paginar resultados y compartir una URL que conserva la búsqueda, los filtros y la página.',
      'Abrir una ficha individual y volver al mismo listado. Los favoritos se guardan en localStorage.',
    ],
    technicalNotes: [
      'La interfaz solicita los datos de forma asíncrona, procesa la respuesta JSON y renderiza los resultados.',
      'Los módulos de JavaScript gestionan las consultas y los estados de carga, error y ausencia de resultados.',
    ],
    repository: 'https://github.com/jcldotdev/rick-and-morty-wiki',
    demo: 'https://jcldotdev.github.io/rick-and-morty-wiki/',
  },
  {
    id: 'proyecto-frontend-gallery',
    title: 'Frontend Gallery',
    description: 'Colección de siete maquetaciones responsive que muestra mi evolución con CSS nativo, CSS Grid, Bootstrap y Tailwind CSS.',
    technologies: ['HTML', 'CSS', 'CSS Grid', 'Bootstrap', 'Tailwind CSS'],
    cover: {
      src: frontendGalleryCover,
      alt: 'Portada de Frontend Gallery con Zenit destacado, los filtros por tecnología y la primera fila de proyectos',
    },
    coverPosition: 'center top',
    gallery: [
      {
        src: barlovento,
        alt: 'Catálogo de mobiliario de Barlovento con piezas distribuidas en una cuadrícula',
        caption: 'Barlovento — CSS nativo y CSS Grid',
      },
      {
        src: nomadaCoworking,
        alt: 'Página de Nómada Coworking con una presentación en dos columnas y tarjetas de ventajas',
        caption: 'Nómada Coworking — Bootstrap y CSS propio',
      },
      {
        src: biciclo,
        alt: 'Página del taller Biciclo con una ilustración de bicicleta y una cuadrícula de servicios',
        caption: 'Biciclo — Tailwind CSS',
      },
    ],
    context: 'Las siete páginas parten de prácticas y entregas de maquetación. La galería las reúne en un solo proyecto y permite explorarlas por tecnología.',
    technicalNotes: [
      'CSS nativo en Horno Real y Barlovento. Barlovento usa CSS Grid para distribuir el catálogo de productos.',
      'Bootstrap y CSS propio en Vivero Brote y Nómada Coworking. En Nómada, la rejilla de Bootstrap organiza la presentación y las tarjetas.',
      'Tailwind CSS en Biciclo, Zenit y Brote. Biciclo usa utilidades responsive para adaptar la presentación y la cuadrícula de servicios.',
    ],
    repository: 'https://github.com/jcldotdev/frontend-gallery',
    demo: 'https://jcldotdev.github.io/frontend-gallery/',
  },
];
