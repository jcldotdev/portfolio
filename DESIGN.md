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

1. Header discreto con navegación por secciones, control de la constelación y selector de tema.
2. Hero con retrato circular, perfiles profesionales, nombre y subtítulo. Teclas de tecnologías debajo.
3. Proyectos: portada de GymBook a ancho completo con título, descripción y tecnologías debajo. El resto en parejas cuando hay espacio.
4. Trayectoria: próxima etapa profesional, formación y experiencia reales, sin mostrar fechas.
5. Sobre mí: perfil profesional e intereses.
6. Contacto: LinkedIn y GitHub; otros canales solo con confirmación.

La navegación debe funcionar sin esperar a animaciones. Cada proyecto tiene una página de detalle con contenido confirmado y espacio para añadir capturas, código y demo cuando estén disponibles.

Idioma inicial: español, con «Web Developer» como subtítulo de presentación. La experiencia profesional se describe según la trayectoria real.

## 3. Identidad visual

Estética minimalista, tecnológica, monocromática y editorial. El retrato y los textos mantienen una jerarquía clara. Las portadas de proyectos y los logotipos de tecnologías aportan color.

### Tokens de tema

| Rol | Claro | Oscuro |
| --- | --- | --- |
| Fondo | #F5F5F5 | #000000 |
| Superficie | #FFFFFF | #0D0D0D |
| Borde | #D4D4D8 | #242424 |
| Texto principal | #18181B | #F5F5F5 |
| Subtítulo | #3F3F46 | #D4D4D4 |
| Texto secundario | #52525B | #A3A3A3 |

- Centralizar tokens semánticos; evitar colores duplicados o estilos inconsistentes.
- En escritorio, la navegación se alinea a la derecha junto a los controles de pausa y tema. En móvil conserva su segunda fila. El botón de tema no tiene borde permanente. Ambos controles miden 44 × 44 px y conservan el foco visible. La luna indica que cambia a oscuro y el sol que cambia a claro. La etiqueta accesible describe la próxima acción.
- En la primera visita se aplica la preferencia del sistema y se siguen sus cambios hasta la primera pulsación. El botón alterna entre claro y oscuro y guarda cada elección en `localStorage`.
- Las elecciones antiguas de claro y oscuro siguen siendo válidas. El valor antiguo `system`, la ausencia de valor y los valores desconocidos siguen la preferencia del sistema. La elección guardada se aplica en la cabecera del documento antes de pintar la página.
- Verificar contraste de textos, estados de foco y controles con ambos temas y con la preferencia del sistema.
- Los tonos vivos identifican tecnologías y portadas; no inundar de color todo el fondo.
- Bordes finos, esquinas moderadas (orientativamente 8–12 px), sombras suaves y espacio negativo.
- Evitar estética cyberpunk, brillos excesivos, cristal en todas las superficies y degradados indiscriminados.
- Tipografía principal Manrope. IBM Plex Mono para pequeños detalles técnicos. No más de dos familias; verificar licencias y carga.
- Contenedor de contenido centrado con ancho máximo orientativo de 1200–1280 px. La composición del hero se ajustará de manera independiente si es necesario.
- Responsive fluido: dos columnas de proyectos en escritorio y una por debajo de aproximadamente 1000 px; fijar el punto exacto tras comprobar legibilidad y capturas. No crear scroll horizontal de página ni forzar una altura de pantalla que recorte contenidos.

## 4. Hero

La composición definitiva es lateral y compacta. El conjunto queda centrado en el contenedor. En escritorio, el retrato frontal se sitúa a la izquierda y mide aproximadamente entre 150 y 180 px de alto. A su derecha se muestran los enlaces de perfil con iconos locales y etiquetas accesibles, el nombre completo en Manrope y «Web Developer» en el mismo color que el nombre. Las 13 teclas ocupan una fila independiente a partir de 64 rem.

Por debajo de 48 rem la presentación se apila y centra, con el retrato encima de los perfiles. Las teclas se reparten en filas centradas según el espacio disponible. La comparación de composiciones queda cerrada.

### 4.1. Retrato

El retrato artístico de tinta y partículas usa `src/assets/technologies/avatar-tinta.png` con fondo antracita en el tema claro y `src/assets/technologies/avatar-tinta-blanco.png` con fondo blanco en el oscuro. Las dos imágenes se muestran con sus colores originales según el tema seleccionado o la preferencia del sistema. Comparten posición, tamaño de 152 a 176 px de diámetro, recorte circular centrado y transparencia exterior. Astro genera variantes WebP de 176, 352 y 528 px para cada imagen.

El retrato permanece estático y las teclas no lo modifican. El retrato anterior, `src/assets/technologies/portrait.png`, se conserva hasta que se valide el cambio.

### 4.2. Teclas de tecnologías

Teclas individuales con apariencia de tecla mecánica en la parte inferior del hero. Se distribuyen en una fila en escritorio cuando hay espacio y en varias filas centradas en móvil. Cada tecla tiene una cara y una base neutras diferenciadas, con sombra hacia abajo y a la derecha. La cara se hunde al pulsarla sin afectar a la distribución y el movimiento se desactiva con la preferencia de movimiento reducido. Al pasar el cursor o enfocar con el teclado se muestra el nombre justo encima de su tecla, sin desplazar el contenido. El color de la tecnología resalta la tecla en ambos temas. El foco conserva un contorno visible. Sin sonido por defecto.

Los iconos se sirven localmente y su tamaño visual se equilibra respetando sus proporciones. Java se identifica con Duke y SQL con un icono genérico de base de datos. Spring Boot y Docker se identifican con texto por las condiciones de uso de sus logotipos. Los créditos y las licencias se documentan en `public/licenses/technology-icons.txt`.

Cada tecla sirve de acceso directo a trabajos o formación relacionados; no es solo decoración. La persona puede continuar haciendo scroll y ver GymBook sin utilizar las teclas.

Listado inicial a validar: HTML, CSS, JavaScript, Java, PHP, SQL, Bootstrap, Tailwind, Spring Boot, Laravel, Docker, Git y WordPress. GitHub se puede representar junto a Git; no añadir tecnologías ajenas a la formación como si ya estuvieran dominadas. Las herramientas nuevas utilizadas para construir el portfolio se distinguirán de los conocimientos adquiridos durante DAW.

| Tecnología | Evidencia/destino |
| --- | --- |
| HTML/CSS | LittleFarm, simulación web de Cine, R&M Wiki y Frontend Gallery |
| JavaScript | LittleFarm, simulación web de Cine, R&M Wiki y front original de GymBook |
| Java | GymBook y Cine |
| Spring Boot | GymBook |
| SQL | Cine (SQL directo) y GymBook (persistencia relacional mediante JPA) |
| Bootstrap | Frontend Gallery |
| Tailwind | Frontend Gallery y el frontend modernizado de GymBook |
| PHP/Laravel | Trayectoria y formación de 2.º; proyecto final cuando exista |
| WordPress | Formación de 2.º; sin aplicación independiente |
| Docker/Git | Trayectoria y evidencias reales de despliegue/control de versiones cuando estén disponibles |

Una tecla lleva al proyecto asociado o filtra la sección de proyectos por tecnología si hay varios trabajos relacionados. En la vista filtrada, «Ver todos los proyectos» recupera la lista completa. Las tecnologías pendientes de evidencia en proyectos llevan a la entrada de DAW. Cada tecla tiene nombre accesible y se activa con teclado o con un toque.

### 4.3. Constelación global de la página principal

`Constellation.astro` contiene un único Canvas 2D decorativo, fijo al área visible del navegador y detrás de todas las secciones. El fondo no captura eventos. Las tarjetas conservan sus superficies y el fondo se atenúa bajo la presentación y el texto de «Sobre mí». La lógica de dibujo reside en `src/utils/constellation.ts`.

En reposo, las estrellas y las conexiones son monocromáticas y siguen el tema. Las estrellas se desplazan lentamente y cada trazo sigue sus extremos y se atenúa con la distancia. Al pasar el cursor o enfocar una tecla con el teclado, toda la red adopta de inmediato el color del catálogo. Una onda de luz parte de la tecla si se permite el movimiento. La previsualización es independiente de `technology-select`.

Al activar un filtro, la lista de proyectos comunica su color al Canvas. Se mantiene al desplazarse y al navegar entre secciones. Otra tecla puede previsualizar su color temporalmente. Al salir de ella vuelve el color del filtro. «Ver todos los proyectos» recupera la lista completa y el tono del tema. Los enlaces a un proyecto concreto o a formación no activan filtros. El texto y las superficies conservan sus colores neutros.

El botón junto al selector de tema permite pausar o reanudar la constelación. Con `prefers-reduced-motion: reduce` permanece visible y deshabilitado. Tanto la pausa como el movimiento reducido detienen el desplazamiento y la onda, pero el color se repinta al cambiar de tecla, filtro o tema. Sin JavaScript o Canvas se muestran estrellas estáticas mediante CSS. Las teclas conservan sus enlaces y el foco visible.

La densidad se calcula por el área visible, aproximadamente una estrella por cada 3300 px², con un máximo de 420 estrellas y 420 conexiones. La escala de dibujo se limita a 2. Un solo bucle de `requestAnimationFrame` apunta a 30 fotogramas por segundo y se detiene al ocultar la pestaña. Salir del hero no interrumpe el movimiento.

## 5. Proyectos principales

El orden normal de lectura prioriza GymBook sobre los demás. No inflar el número de proyectos para completar una cuadrícula.

Todas las tarjetas tendrán obligatoriamente una portada visual en la versión definitiva. La portada va encima del nombre, la descripción, las tecnologías y el enlace al detalle, integrada en el borde y las esquinas de la tarjeta. GymBook ocupa todo el ancho y usa un marco panorámico de 21:9 con un máximo de 25 rem de alto. Las demás tarjetas usan un marco de 16:9 y se disponen en dos columnas a partir de 64 rem y en una por debajo.

Las portadas conservan sus colores originales y son la fuente principal de color de la sección. Durante el desarrollo, cada tarjeta que aún carezca de imagen mantiene su marco con el rótulo «Captura pendiente». Las superficies opacas mantienen el texto legible sobre la constelación en ambos temas. Al pasar por el enlace se refuerza el borde y se desplaza ligeramente la flecha. Con movimiento reducido se conserva el cambio de borde sin transición.

Astro genera las cinco fichas en `/proyectos/<slug>/` desde el catálogo de `src/data/projects.ts`. El detalle reutiliza el resumen, las tecnologías y la portada. Las secciones de contexto, funcionalidades y decisiones, la galería y los enlaces externos aparecen al añadir los datos correspondientes. El regreso lleva a la tarjeta de origen y utiliza la ruta base del sitio. El selector de tema es el mismo que usa la portada.

Para Frontend Gallery queda pendiente incorporar una portada y una galería con capturas reales, revisar su encuadre y legibilidad, y verificar los enlaces a los trabajos antes de añadirlos.

### 5.1. GymBook — destacado

Proyecto final de 1.º DAW. Aplicación full stack para consulta y gestión de rutinas de entrenamiento.

- Original: Java, Spring Boot, REST, JPA/Hibernate, H2/MySQL según configuración, HTML/CSS/JavaScript modular; arquitectura por capas y pruebas. Entidades: Deportista, Rutina, DíaRutina, Ejercicio, GrupoMuscular.
- Documentación original: README, UML/JavaDoc y resultados históricos de pruebas; revisar y ejecutar pruebas de la versión final antes de publicar cifras.
- Primera modernización: frontend en React, TypeScript, Vite y Tailwind CSS que reutiliza la API REST de Java y Spring Boot. La interfaz nueva ofrece consultas de solo lectura en la biblioteca de rutinas, el detalle por días y el catálogo de ejercicios.
- La tarjeta destacada usa un recorte panorámico de la captura de la biblioteca. La ficha muestra las tres vistas en capturas completas de escritorio. Astro sirve variantes WebP y conserva el color de la interfaz.
- El enlace público lleva al código de la versión académica. La edición en la interfaz modernizada y su demo pública quedan pendientes.

### 5.2. LittleFarm

LittleFarm moderniza STEM Farm, el primer proyecto académico de programación en JavaScript. Conserva el cuidado de animales por turnos y sustituye los cuadros de diálogo por una interfaz adaptable con arte pixelado. Añade guardado local, mejoras de mercado con efectos en la partida y un encuentro con el lobo.

- Usa HTML, CSS y módulos de JavaScript. Las reglas, la interfaz y el guardado tienen responsabilidades separadas.
- La tarjeta usa la captura de escritorio. La ficha muestra esa misma imagen completa y las capturas del mercado y del evento del lobo.
- Se mantiene la ruta `/proyectos/stem-farm/` para conservar los enlaces existentes. La ficha enlaza a la demo pública de GitHub Pages y al repositorio de LittleFarm.

### 5.3. Cine

La versión modernizada unifica las entregas de Programación, Entornos de Desarrollo y Bases de Datos de 1.º de DAW en un proyecto de cartelera, proyecciones y reservas.

- La aplicación de consola en Java gestiona proyecciones y reservas en memoria. El modelo orientado a objetos se documenta con un diagrama de clases UML y Javadoc. El trabajo de Bases de Datos reúne el diagrama E/R, el modelo relacional y los scripts SQL para MySQL, que se ejecutan de forma independiente.
- La demo web en HTML, CSS y JavaScript permite consultar la cartelera y simular reservas múltiples y su liberación. Parte de datos iniciales exportados desde Java y mantiene su propio estado en el navegador hasta que se recarga la página.
- El proyecto incluye 46 pruebas automatizadas, repartidas entre 39 pruebas JUnit del dominio Java ejecutadas con Maven y 7 de la simulación web ejecutadas con Node.js.
- La tarjeta usa la captura real de la cartelera con el encuadre 16:9 de la cuadrícula. La ficha muestra la cartelera completa y la captura de la reserva múltiple, con enlaces a la demo pública en GitHub Pages y al repositorio de Cine.

### 5.4. R&M Wiki

La edición modernizada amplía la entrega académica con un catálogo y fichas individuales conectados a The Rick and Morty API. Usa HTML, CSS y módulos de JavaScript para consultar la API REST.

- El catálogo permite buscar por nombre o ID, combinar los filtros de estado y especie y paginar. La consulta se conserva en la URL y los favoritos persisten en `localStorage`.
- La portada reutiliza la captura de escritorio del catálogo. La página de proyecto muestra el catálogo completo y la ficha de Rick Sanchez. Incluye los enlaces a la demo pública en GitHub Pages y al repositorio.
- El proyecto se presenta como no oficial y atribuye los datos y retratos a [The Rick and Morty API](https://rickandmortyapi.com/).

### 5.5. Frontend Gallery

Galería agrupada de maquetaciones para mostrar la progresión sin elevar cada ejercicio a proyecto principal. CSS nativo, responsive, flex/grid, Bootstrap y Tailwind. Selección inicial a revisar visualmente: Gymastica y Barlovento (CSS nativo), Vivero Brote (Bootstrap), Biciclo y Nimbo (Tailwind); Navidad Mágica u Horno Real solo si mejoran la selección. Horno Real no incluye las transiciones que quedaron sin realizar en la entrega. No duplicar R&M Wiki dentro de esta galería.

Las portadas de los trabajos pueden tener colores propios. Usar capturas reales de los trabajos definitivos y el mismo sistema visual de encuadre, tamaño, título, descripción breve y enlaces. No publicar imágenes conceptuales como si fueran capturas.

### 5.6. Futuras incorporaciones y reservas

- Proyecto final de 2.º DAW en PHP: segundo proyecto destacado cuando esté terminado. Hasta entonces, mostrar los conocimientos de PHP, PDO y Laravel en la trayectoria, no inventar una aplicación o demo.
- WordPress solo como conocimiento adquirido.
- Trofeo Rector en reserva como evidencia de modelado relacional; no proyecto independiente (solapa con Cine/GymBook).
- No incluir trabajos del profesor como propios (STEMairlines es ejemplo docente). No incluir ejercicios redundantes sin valor diferencial.

## 6. Trayectoria y contenido personal

Línea vertical con tarjetas alternadas en escritorio y una columna legible en pantallas pequeñas. La primera tarjeta presenta la próxima etapa con un borde discontinuo. Las entradas de formación y empleo se ordenan de la más reciente a la más antigua, sin fechas visibles.

- **Próxima etapa — ¿Tu empresa?** Busco incorporarme a un equipo de desarrollo en el que aplicar mis conocimientos y seguir creciendo profesionalmente.
- **Desarrollo de Aplicaciones Web — formación en curso.** Una sola entrada para ambos cursos. En 2.º, Escuela Arte Granada, con PHP, PDO, Laravel, Bootstrap, Tailwind, WordPress, Docker y despliegue. En 1.º, Escuela STEM Granada, con Java, HTML, CSS, JavaScript, POO, SQL, Git y la API REST de GymBook con Spring Boot.
- **Administrativo — Centro Residencial de Mayores EntreÁlamos.** Gestión administrativa, contable y documental, facturación, procesos internos y atención al cliente.
- **Grado en Economía — Universidad de Granada.** Formación universitaria y capacidad analítica.

Sobre mí incluye la experiencia profesional previa, la formación en Economía y DAW y la formación AWS Academy Cloud Foundations. «Inglés — C1 Advanced (Cambridge)» se destaca visualmente. Mantener las afirmaciones ajustadas al CV. No presentar cursos como experiencia laboral.

El pie de página muestra «jcldotdev» como enlace a https://github.com/jcldotdev. El hero enlaza al mismo perfil de GitHub y al perfil de LinkedIn confirmado por el titular en https://www.linkedin.com/in/javier-cabrera-linares-36732a428/. No incluir teléfono ni descarga del CV.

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
- Composición lateral del hero, proyectos y trayectoria: https://github.com/yujisatojr/react-portfolio-template y https://yujisatojr.github.io/react-portfolio-template/
- Comparación clásica: https://devfolio.js.org/
- Animación: https://simpleparallax.com/, https://atroposjs.com/, https://lenis.dev/, https://dixonandmoe.com/rellax/, https://michalsnik.github.io/aos/, https://gsap.com/docs/v3/Plugins/ScrollTrigger/, https://scroll.locomotive.ca/.

Stack acordado para el portfolio: Astro, TypeScript y Tailwind CSS v4. React solo en interacciones que lo justifiquen; CSS nativo, SVG y Canvas; GSAP/ScrollTrigger cuando haga falta. Three.js y Lenis pendientes de validación. GitHub Actions y GitHub Pages como propuesta inicial de publicación estática. Aplicaciones con backend en repositorios y despliegues independientes. No instalar todas las dependencias en la fase inicial.

Entorno del titular: Linux Mint 22.3, Node 24 mediante NVM, npm 11, VS Code con Codex, Git y Docker/Compose. Repositorio jcldotdev/portfolio, rama main. Los originales académicos se conservan aparte; no introducir ZIP, dependencias, credenciales ni aplicaciones completas en el repositorio estático del portfolio.

## 9. Plan de implementación

1. Repositorio, documentación, Astro/TypeScript/Tailwind y comprobación de compilación.
2. Tokens de tema, estructura, navegación, diseño responsive y contenido base con espacios reservados.
3. Hero lateral, retrato circular estático, teclas y constelación global reactiva. Cabecera y hero cerrados provisionalmente hasta la revisión visual final.
4. Cuadrícula de proyectos, GymBook destacado y plantilla estática de fichas.
5. Capturas y ampliación de las fichas. Mejoras de los proyectos originales y demos cuando corresponda. Trayectoria y contacto.
6. Transiciones, accesibilidad, rendimiento, enlaces, SEO, revisión de privacidad y despliegue.
7. Incorporar el proyecto final de 2.º DAW y futuras actualizaciones.

Antes de publicar se deben sustituir espacios reservados y verificar que proyectos, enlaces y afirmaciones representan trabajo real. Una página base en desarrollo no es un resultado publicable.

## 10. Mejoras visuales pendientes

- Diseñar un logotipo personal JCL y su favicon.
- Diferenciar sutilmente las secciones.
- Incorporar animaciones de entrada durante el scroll.
- Realizar una revisión estética global cuando estén incorporados los proyectos reales.
- Aumentar ligeramente la sombra lateral derecha de las teclas.
- Revisar alternativas gráficas para Spring Boot y Docker.
