# Portfolio — diseño y alcance

Documento de referencia de producto y diseño. Las decisiones aprobadas deben respetarse; los detalles marcados como pendientes se resolverán mediante prototipos y revisión visual, no mediante cambios arbitrarios.

## 1. Objetivo

Portfolio profesional de Javier Cabrera Linares, estudiante de 2.º de Desarrollo de Aplicaciones Web (DAW) y graduado en Economía. Debe mostrar proyectos, evolución técnica y experiencia previa con claridad. Aunque el objetivo inmediato es ayudar a conseguir las primeras prácticas, el sitio no se presenta como un portfolio de prácticas: debe seguir siendo útil al terminar DAW y durante la trayectoria profesional.

- Mostrar pocos trabajos representativos, bien explicados y funcionales.
- Priorizar competencias diferentes, sin repetir ejercicios que acreditan lo mismo.
- Permitir una consulta rápida y una exploración más profunda.
- Diferenciar los trabajos académicos originales de las mejoras posteriores.
- El CV incluirá la URL del portfolio. El portfolio enlazará a LinkedIn y GitHub; la descarga del CV se hará desde LinkedIn, no desde el portfolio.
- No publicar el teléfono, correo personal, CV original, datos privados ni fotografías originales. Un correo profesional público solo se añadirá si el titular lo aprueba.

## 2. Arquitectura de información

Orden de la página principal:

1. Header discreto: navegación por secciones y selector de tema.
2. Hero: presentación, retrato ilustrado, escultura digital y teclas de tecnologías.
3. Proyectos: GymBook destacado a ancho completo; el resto en parejas cuando hay espacio.
4. Trayectoria: formación y experiencia reales, sin mostrar fechas.
5. Sobre mí: perfil profesional e intereses.
6. Contacto: LinkedIn y GitHub; otros canales solo con confirmación.

La navegación debe funcionar sin esperar a animaciones. Cada proyecto podrá abrir una página de detalle con más información, capturas, código y demo cuando exista. No crear botones o enlaces que simulen destinos inexistentes.

Idioma inicial: español. No introducir bilingüismo hasta que se decida. Utilizar «Desarrollo de aplicaciones web» en el subtítulo de presentación; no atribuir experiencia profesional como desarrollador que aún no se tiene.

## 3. Identidad visual

Estética minimalista, tecnológica, monocromática y editorial. El retrato, las partículas y los textos no deben competir. Las portadas de proyectos y los logotipos de tecnologías aportan color.

### Tokens de tema

| Rol | Claro | Oscuro |
| --- | --- | --- |
| Fondo | #F5F5F5 | #111113 |
| Superficie | #FFFFFF | #1C1C1F |
| Borde | #D4D4D8 | #333338 |
| Texto principal | #18181B | #F4F4F5 |
| Subtítulo | #3F3F46 | #A1A1AA |
| Texto secundario | #52525B | #A1A1AA |

- Centralizar tokens semánticos; evitar colores duplicados o estilos inconsistentes.
- Claro, oscuro y sistema. Sistema como opción inicial; persistir elecciones explícitas y reaccionar a cambios del sistema cuando esa opción esté activa. Evitar el destello de tema incorrecto.
- Verificar contraste de textos, estados de foco y controles en los tres modos.
- Los tonos vivos identifican tecnologías y portadas; no inundar de color todo el fondo.
- Bordes finos, esquinas moderadas (orientativamente 8–12 px), sombras suaves y espacio negativo.
- Evitar estética cyberpunk, brillos excesivos, cristal en todas las superficies y degradados indiscriminados.
- Tipografía principal propuesta: Manrope; alternativa Inter. IBM Plex Mono para pequeños detalles técnicos. No más de dos familias; verificar licencias y carga.
- Contenedor de contenido centrado con ancho máximo orientativo de 1200–1280 px. La composición del hero se ajustará de manera independiente si es necesario.
- Responsive fluido: dos columnas de proyectos en escritorio y una por debajo de aproximadamente 1000 px; fijar el punto exacto tras comprobar legibilidad y capturas. No crear scroll horizontal de página ni forzar una altura de pantalla que recorte contenidos.

## 4. Hero — tres elementos coordinados

### 4.1. Retrato

Ilustración monocromática a partir de una fotografía que aportará el titular. Preferencia por posterizado o híbrido entre posterizado y pintura digital semirrealista; grafito como alternativa. Estética sobria, no caricaturesca.

Trazado facial geométrico original inspirado en el efecto de líneas blancas de Disclosure, sin calcar el diseño. Idealmente dos capas: ilustración rasterizada y trazado SVG alineado, animable mediante dibujo progresivo. Ajustar contraste al tema, encuadre y composición final. No publicar ni incorporar al repositorio la fotografía personal original. La ilustración puede seguir siendo reconocible; no afirmar anonimato.

Hasta que haya una imagen aprobada, utilizar un espacio reservado claramente identificado en desarrollo. No generar ni publicar una representación facial del titular sin su foto y aprobación.

### 4.2. Teclas de tecnologías

Teclas individuales con apariencia física, organizadas en filas en la parte inferior del hero; no simular un teclado completo. Superficie neutra, logotipos con colores propios, relieve, animación de pulsación, estados hover y focus visibles. Sin sonido por defecto.

Cada tecla sirve de acceso directo a trabajos o formación relacionados; no es solo decoración. La persona puede continuar haciendo scroll y ver GymBook sin utilizar las teclas.

Listado inicial a validar: HTML, CSS, JavaScript, Java, PHP, SQL, Bootstrap, Tailwind, Spring Boot, Laravel, Docker, Git y WordPress. GitHub se puede representar junto a Git; no añadir tecnologías ajenas a la formación como si ya estuvieran dominadas. Las herramientas nuevas utilizadas para construir el portfolio se distinguirán de los conocimientos adquiridos durante DAW.

| Tecnología | Evidencia/destino |
| --- | --- |
| HTML/CSS | R&M Wiki y Frontend Gallery |
| JavaScript | STEM Farm, R&M Wiki y front original de GymBook |
| Java | GymBook y Cine |
| Spring Boot | GymBook |
| SQL | Cine (SQL directo) y GymBook (persistencia relacional mediante JPA) |
| Bootstrap/Tailwind | Frontend Gallery |
| PHP/Laravel | Trayectoria y formación de 2.º; proyecto final cuando exista |
| WordPress | Formación de 2.º; sin aplicación independiente |
| Docker/Git | Trayectoria y evidencias reales de despliegue/control de versiones cuando estén disponibles |

Si una tecnología corresponde a varios trabajos, facilitar acceso a ellos desde la misma sección sin duplicar tarjetas ni inventar contenido. La interacción exacta (ancla, lista o filtro) se concretará al implementar el componente. Las teclas tendrán nombre accesible incluso cuando solo se muestre su logotipo. El foco de teclado también activa la indicación visual. En táctil, pulsar lleva al destino sin depender del hover.

### 4.3. Escultura digital reactiva

Elemento de impacto opcional y no intrusivo.

- En reposo: forma abstracta y orgánica de partículas con movimiento suave.
- Cursor sobre la escultura: reacción sutil a la posición del puntero.
- Hover o foco sobre una tecla: las partículas se reorganizan suavemente formando el nombre de la tecnología; opcionalmente adoptan su color. Mantener el logotipo en la tecla y el nombre legible en la animación.
- Al retirar el foco o cursor: regresar a la forma abstracta.
- El contenedor conserva dimensiones; las transiciones no desplazan el hero ni bloquean el scroll.
- Probar primero partículas y, como alternativa, arte generativo mediante filamentos u ondas. Se permite combinar ambos si funciona mejor. Descartadas las piezas geométricas voluminosas.
- Prototipos aislados antes de consolidar la implementación. Canvas 2D es el punto de partida; Three.js/WebGL solo si es necesario y se demuestra una ventaja. Mantener alternativa estática para movimiento reducido, equipos menos potentes y pantallas pequeñas.

La composición exacta del hero, los tamaños y el acabado de los prototipos siguen pendientes de revisión visual. No confundir las referencias conceptuales con un diseño pixel perfect definitivo.

## 5. Proyectos principales

El orden normal de lectura prioriza GymBook sobre los demás. No inflar el número de proyectos para completar una cuadrícula.

### 5.1. GymBook — destacado

Proyecto final de 1.º DAW. Aplicación full stack para consulta y gestión de rutinas de entrenamiento.

- Original: Java, Spring Boot, REST, JPA/Hibernate, H2/MySQL según configuración, HTML/CSS/JavaScript modular; arquitectura por capas y pruebas. Entidades: Deportista, Rutina, DíaRutina, Ejercicio, GrupoMuscular.
- Documentación original: README, UML/JavaDoc y resultados históricos de pruebas; revisar y ejecutar pruebas de la versión final antes de publicar cifras.
- Conservar backend y lógica existente, mejorar front y experiencia de uso; valorar React + TypeScript + Tailwind para la versión renovada. Despliegue real y Docker cuando proceda.
- Mostrar problema, funcionalidades, decisiones de arquitectura, código, capturas y demo real si se consigue alojar.
- Una fila completa; tratamiento destacado, sin hacer crecer indefinidamente la portada en pantallas grandes.

### 5.2. STEM Farm

Primer proyecto de programación JavaScript. Juego de granja por turnos con gestión del estado, recursos, animales y eventos aleatorios.

- Priorizar lógica, funciones, estructuras, eventos, DOM y estado.
- Transformar interacción basada en prompt/alert en una interfaz básica jugable. Refactor modular y pequeñas mejoras que aporten valor; no convertirlo en un juego complejo.
- Integrar conceptos de otros ejercicios de JavaScript únicamente cuando encajen de manera natural y se puedan defender. No mostrar minijuegos redundantes como proyectos principales.

### 5.3. Sistema de gestión de cine

Caso de estudio de Java, POO, UML, pruebas unitarias, modelado relacional, SQL y estadísticas.

- La aplicación Java y los trabajos SQL son entregas académicas relacionadas, pero no están integrados de origen. Explicarlo con honestidad.
- Posible demostración pequeña de reservas/asientos y consultas de estadísticas, sin reconstruir un sistema comercial completo.
- No atribuir una integración o funcionalidad que no exista.

### 5.4. R&M Wiki

Muestra de los primeros conocimientos de maquetación y JavaScript: consumo de API de personajes, solicitudes HTTP, JSON, asincronía, renderizado dinámico, parámetros y favoritos.

- Destacar el consumo de API como valor diferencial. No repetir REST Countries solo para enseñar otra consulta a API.
- Verificar licencias y condiciones de recursos de terceros (nombre, personajes, imágenes y API) antes de publicar. Si no procede, documentar el aprendizaje o sustituir recursos por una demostración original.

### 5.5. Frontend Gallery

Galería agrupada de maquetaciones para mostrar la progresión sin elevar cada ejercicio a proyecto principal. CSS nativo, responsive, flex/grid, Bootstrap y Tailwind. Selección inicial a revisar visualmente: Gymastica y Barlovento (CSS nativo), Vivero Brote (Bootstrap), Biciclo y Nimbo (Tailwind); Navidad Mágica u Horno Real solo si mejoran la selección. Horno Real no incluye las transiciones que quedaron sin realizar en la entrega. No duplicar R&M Wiki dentro de esta galería.

Las portadas de los trabajos pueden tener colores propios. Usar capturas reales de los trabajos definitivos y el mismo sistema visual de encuadre, tamaño, título, descripción breve y enlaces. No publicar imágenes conceptuales como si fueran capturas.

### 5.6. Futuras incorporaciones y reservas

- Proyecto final de 2.º DAW en PHP: segundo proyecto destacado cuando esté terminado. Hasta entonces, mostrar los conocimientos de PHP, PDO y Laravel en la trayectoria, no inventar una aplicación o demo.
- WordPress solo como conocimiento adquirido.
- Trofeo Rector en reserva como evidencia de modelado relacional; no proyecto independiente (solapa con Cine/GymBook).
- No incluir trabajos del profesor como propios (STEMairlines es ejemplo docente). No incluir ejercicios redundantes sin valor diferencial.

## 6. Trayectoria y contenido personal

Línea vertical con tarjetas alternadas en escritorio y una columna legible en pantallas pequeñas, inspirada en la estructura de la referencia. Sin fechas visibles. Orden reciente a antiguo; diferenciar formación de empleo.

- **2.º DAW — Escuela Arte Granada.** Actualmente cursando: PHP, PDO, Laravel, Bootstrap, Tailwind, WordPress, Docker y despliegue.
- **1.º DAW — Escuela STEM Granada.** Java, HTML, CSS, JavaScript, POO, SQL, Git, Spring Boot y REST; proyecto GymBook.
- **Administrativo — Centro Residencial de Mayores EntreÁlamos.** Gestión administrativa, contable y documental, facturación, procesos internos y atención al cliente.
- **Grado en Economía — Universidad de Granada.** Formación universitaria y capacidad analítica.

Sobre mí: experiencia profesional previa, formación en Economía y DAW, Cambridge C1 Advanced y AWS Academy Cloud Foundations. Mantener las afirmaciones ajustadas al CV. No presentar cursos como experiencia laboral. Enlaces: https://github.com/jcldotdev y perfil de LinkedIn pendiente de confirmar antes de publicar. No incluir teléfono ni descarga del CV.

## 7. Movimiento, accesibilidad y rendimiento

- CSS para efectos simples; GSAP + ScrollTrigger para animación vinculada al scroll cuando aporte valor. Lenis es opcional: no añadir más de una solución de smooth scroll.
- No implementar intro obligatoria, bloqueo de scroll ni carrusel horizontal forzado de proyectos. Una transición debe mejorar la experiencia, no ralentizar el acceso a la información.
- Respetar prefers-reduced-motion; proporcionar equivalentes estáticos funcionales. No depender de hover, color o animación para comunicar información.
- HTML semántico, contraste, foco visible, navegación por teclado, etiquetas accesibles, texto alternativo y orden de lectura coherente.
- Optimizar imágenes y fuentes; animación de partículas limitada y adaptativa. Detener o reducir animaciones fuera de pantalla o cuando la pestaña está oculta. Evitar múltiples librerías para el mismo efecto.
- Probar dispositivos, temas y navegación con y sin animación.

## 8. Referencias y tecnología

Referencias de inspiración, no plantillas para clonar:

- Teclas: https://github.com/Naresh-Khatri/3d-portfolio
- Distribución de proyectos y trayectoria: https://github.com/yujisatojr/react-portfolio-template y https://yujisatojr.github.io/react-portfolio-template/
- Comparación clásica: https://devfolio.js.org/
- Efecto facial: referencia visual de Disclosure proporcionada por el titular; trazado propio.
- Animación: https://simpleparallax.com/, https://atroposjs.com/, https://lenis.dev/, https://dixonandmoe.com/rellax/, https://michalsnik.github.io/aos/, https://gsap.com/docs/v3/Plugins/ScrollTrigger/, https://scroll.locomotive.ca/.

Stack acordado para el portfolio: Astro, TypeScript y Tailwind CSS v4. React solo en interacciones que lo justifiquen; CSS nativo, SVG y Canvas; GSAP/ScrollTrigger cuando haga falta. Three.js y Lenis pendientes de validación. GitHub Actions y GitHub Pages como propuesta inicial de publicación estática. Aplicaciones con backend en repositorios y despliegues independientes. No instalar todas las dependencias en la fase inicial.

Entorno del titular: Linux Mint 22.3, Node 24 mediante NVM, npm 11, VS Code con Codex, Git y Docker/Compose. Repositorio jcldotdev/portfolio, rama main. Los originales académicos se conservan aparte; no introducir ZIP, dependencias, credenciales ni aplicaciones completas en el repositorio estático del portfolio.

## 9. Plan de implementación

1. Repositorio, documentación, Astro/TypeScript/Tailwind y comprobación de compilación.
2. Tokens de tema, estructura, navegación, diseño responsive y contenido base con espacios reservados.
3. Prototipos aislados de teclas/partículas y arte generativo, elección por revisión real; hero y retrato.
4. Presentación de GymBook, mejora del proyecto y demo cuando corresponda.
5. STEM Farm, Cine, R&M Wiki y galería frontend. Trayectoria y contacto.
6. Transiciones, accesibilidad, rendimiento, enlaces, SEO, revisión de privacidad y despliegue.
7. Incorporar el proyecto final de 2.º DAW y futuras actualizaciones.

Antes de publicar se deben sustituir espacios reservados y verificar que proyectos, enlaces y afirmaciones representan trabajo real. Una página base en desarrollo no es un resultado publicable.
