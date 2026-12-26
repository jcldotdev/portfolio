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

1. Header discreto con el monograma JCL, navegación por secciones y selector de tema.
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
- En escritorio, la navegación se alinea a la derecha junto al selector de tema. En móvil se abre con un botón de 44 × 44 px y se cierra al elegir una sección o pulsar Escape. El selector de tema permanece visible, mide 44 × 44 px y conserva el foco visible sin borde permanente. La luna indica que cambia a oscuro y el sol que cambia a claro. La etiqueta accesible describe la próxima acción.
- El monograma JCL se vectoriza a partir del PNG aportado y conserva las formas y separaciones de las letras al retirar el punto. La cabecera usa el mismo SVG que el favicon como máscara negra en claro y blanca en oscuro. El favicon sigue el tema del navegador.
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

La composición definitiva es lateral y compacta. El conjunto queda centrado en el contenedor. En escritorio, el retrato frontal se sitúa a la izquierda y mide aproximadamente entre 150 y 180 px de alto. A su derecha se muestran los enlaces de perfil con iconos locales y etiquetas accesibles, el nombre completo en Manrope y «Web Developer» en el mismo color que el nombre. El tamaño de «Web Developer» se adapta al ancho de pantalla para terminar cerca de la C de Cabrera en escritorio. Las 13 teclas forman una fila a partir de 72 rem, dos filas de siete y seis desde 40 rem y filas centradas de hasta cinco en pantallas más estrechas.

Por debajo de 48 rem la presentación se apila y centra, con el retrato encima de los perfiles. Las teclas se reparten en filas centradas según el espacio disponible. La comparación de composiciones queda cerrada.

### 4.1. Retrato

Los retratos de tinta y partículas están en `src/assets/portraits/`. El tema claro usa el retrato de fondo claro y el oscuro, el de fondo oscuro. Comparten posición, tamaño de 152 a 176 px de diámetro, recorte circular, transparencia exterior y colores originales. Las fuentes WebP miden 528 px y Astro genera variantes de 176, 352 y 528 px.

El retrato permanece estático y las teclas no lo modifican.

### 4.2. Teclas de tecnologías

Teclas individuales con apariencia de tecla mecánica en la parte inferior del hero. Se distribuyen en una fila en escritorio cuando hay espacio y en varias filas centradas en móvil. Cada tecla tiene una cara y una base neutras diferenciadas, con laterales simétricos, un bisel superior de 2 px y un relieve más pronunciado hacia abajo. La cara se hunde al pulsarla sin afectar a la distribución y el movimiento se desactiva con la preferencia de movimiento reducido. Al pasar el cursor o enfocar con el teclado se muestra el nombre justo encima de su tecla, sin desplazar el contenido. El color de la tecnología tiñe la cara, el bisel y el borde inferior tanto con el cursor como con el foco de teclado. El foco conserva un contorno visible. Sin sonido por defecto.

Los iconos se sirven localmente y su tamaño visual se equilibra respetando sus proporciones. Java se identifica con Duke y SQL con un icono genérico de base de datos. Spring Boot y Docker usan pictogramas locales propios con una hoja y una ballena, respectivamente. Sus nombres se conservan como etiquetas accesibles. React y TypeScript siguen en la ficha de GymBook. Los créditos y las licencias se documentan en `public/licenses/technology-icons.txt`.

Cada tecla sirve de acceso directo a trabajos o formación relacionados; no es solo decoración. La persona puede continuar haciendo scroll y ver GymBook sin utilizar las teclas.

| Tecnología | Evidencia/destino |
| --- | --- |
| HTML/CSS | Little Farm, simulación web de Kino, R&M Wiki, Frontend Gallery y el frontend original de GymBook |
| JavaScript | Little Farm, simulación web de Kino, R&M Wiki, interacciones de Frontend Gallery y el frontend original de GymBook |
| Java | GymBook y Kino |
| Spring Boot | GymBook |
| SQL | Kino (SQL directo) y GymBook (persistencia relacional mediante JPA) |
| Bootstrap | Frontend Gallery |
| Tailwind | Frontend Gallery y el frontend modernizado de GymBook |
| PHP/Laravel | Trayectoria y formación de 2.º; proyecto final cuando exista |
| WordPress | Formación de 2.º; sin aplicación independiente |
| Docker/Git | Trayectoria y evidencias reales de despliegue/control de versiones cuando estén disponibles |

Una tecla lleva a su evidencia o filtra la sección de proyectos por tecnología si hay varios trabajos relacionados. En la vista filtrada, «Ver todos los proyectos» recupera la lista completa. Las tecnologías sin proyecto asociado llevan a la entrada de DAW. Cada tecla tiene nombre accesible y se activa con teclado o con un toque.

### 4.3. Constelación global de la página principal

`Constellation.astro` contiene un único Canvas 2D decorativo, fijo al área visible del navegador y detrás de todas las secciones. El fondo no captura eventos. Las tarjetas conservan sus superficies y el fondo se atenúa bajo la presentación y el texto de «Sobre mí». La lógica de dibujo reside en `src/utils/constellation.ts`.

En reposo, las estrellas y las conexiones son monocromáticas y siguen el tema. Las estrellas se desplazan lentamente y cada trazo sigue sus extremos y se atenúa con la distancia. Al pasar el cursor o enfocar una tecla con el teclado, toda la red adopta el color de la tecnología, oscurecido en claro y aclarado en oscuro. Las estrellas iluminadas aumentan su radio un 25 %, ganan opacidad y reciben un halo tenue. Una onda de luz parte de la tecla si se permite el movimiento. La previsualización es independiente de `technology-select`.

Al activar un filtro, la lista de proyectos comunica su color al Canvas. Se mantiene al desplazarse y al navegar entre secciones. Otra tecla puede previsualizar su color temporalmente. Al salir de ella vuelve el color del filtro. «Ver todos los proyectos» recupera la lista completa y el tono del tema. Los enlaces a un proyecto concreto o a formación no activan filtros. El texto y las superficies conservan sus colores neutros.

La constelación se anima por defecto. Con `prefers-reduced-motion: reduce` se detienen el desplazamiento y la onda. El color se repinta al cambiar de tecla, filtro o tema. Sin JavaScript o Canvas se muestran estrellas estáticas mediante CSS. Las teclas conservan sus enlaces y el foco visible.

La densidad se calcula por el área visible, aproximadamente una estrella por cada 3300 px², con un máximo de 420 estrellas y 420 conexiones. La escala de dibujo se limita a 2. Un solo bucle de `requestAnimationFrame` apunta a 30 fotogramas por segundo y se detiene al ocultar la pestaña. Salir del hero no interrumpe el movimiento.

## 5. Proyectos principales

El orden normal de lectura prioriza GymBook sobre los demás. No inflar el número de proyectos para completar una cuadrícula.

Todas las tarjetas tendrán obligatoriamente una portada visual en la versión definitiva. La portada va encima del nombre, la descripción y las tecnologías, integrada en el borde y las esquinas de la tarjeta. GymBook ocupa todo el ancho y usa un marco panorámico de 21:9 con un máximo de 25 rem de alto. Las demás tarjetas usan un marco de 16:9 y se disponen en dos columnas a partir de 64 rem y en una por debajo.

Las portadas conservan sus colores originales y son la fuente principal de color de la sección. Durante el desarrollo, cada tarjeta que aún carezca de imagen mantiene su marco con el rótulo «Captura pendiente». Las superficies opacas mantienen el texto legible sobre la constelación en ambos temas. Cada tarjeta completa es un enlace a su ficha con el nombre del proyecto como etiqueta accesible. El borde de 1 px se mantiene en reposo. Al pasar el cursor aparece un contorno exterior gris de 2 px que respeta las esquinas y las dimensiones de la tarjeta. La portada se amplía un 3 % dentro de su marco y el texto permanece fijo. Con movimiento reducido solo cambia el contorno de forma inmediata. El foco de teclado tiene un contorno visible.

Astro genera las cinco fichas en `/proyectos/<slug>/` desde el catálogo de `src/data/projects.ts`. El detalle reutiliza el resumen, las tecnologías y la portada. Las secciones de contexto, funcionalidades y decisiones, la galería y los enlaces externos aparecen al añadir los datos correspondientes. El regreso lleva a la tarjeta de origen y utiliza la ruta base del sitio. El selector de tema es el mismo que usa la portada.

### 5.1. GymBook — destacado

Proyecto final de 1.º DAW. Aplicación full stack para consulta y gestión de rutinas de entrenamiento.

- Original: Java, Spring Boot, REST, JPA/Hibernate, H2/MySQL según configuración, HTML/CSS/JavaScript modular; arquitectura por capas y pruebas. Entidades: Deportista, Rutina, DíaRutina, Ejercicio, GrupoMuscular.
- Documentación original: README, UML/JavaDoc y resultados históricos de pruebas; revisar y ejecutar pruebas de la versión final antes de publicar cifras.
- Primera modernización: frontend en React, TypeScript, Vite y Tailwind CSS que reutiliza la API REST de Java y Spring Boot. La interfaz nueva ofrece consultas de solo lectura en la biblioteca de rutinas, el detalle por días y el catálogo de ejercicios.
- La tarjeta destacada usa un recorte panorámico de la captura de la biblioteca. La ficha muestra las tres vistas en capturas completas de escritorio. Astro sirve variantes WebP y conserva el color de la interfaz.
- El repositorio público incluye el código académico y el frontend modernizado. La ficha enlaza a la demo pública y al repositorio. La edición en la interfaz modernizada queda pendiente.

### 5.2. Little Farm

Little Farm moderniza STEM Farm, el primer proyecto académico de programación en JavaScript. Conserva el cuidado de animales por turnos y sustituye los cuadros de diálogo por una interfaz adaptable con arte pixelado. Añade guardado local, mejoras de mercado con efectos en la partida y un encuentro con el lobo.

- Usa HTML, CSS y módulos de JavaScript. Las reglas, la interfaz y el guardado tienen responsabilidades separadas.
- La tarjeta usa la captura de escritorio. La ficha muestra esa misma imagen completa y las capturas del mercado y del evento del lobo.
- Se mantiene la ruta `/proyectos/stem-farm/` para conservar los enlaces existentes. La ficha enlaza a la demo pública de GitHub Pages y al repositorio de Little Farm.

### 5.3. Kino

La versión modernizada unifica las entregas de Programación, Entornos de Desarrollo y Bases de Datos de 1.º de DAW en un proyecto de cartelera, proyecciones y reservas.

- La aplicación de consola en Java gestiona proyecciones y reservas en memoria. El modelo orientado a objetos se documenta con un diagrama de clases UML y Javadoc. El trabajo de Bases de Datos reúne el diagrama E/R, el modelo relacional y los scripts SQL para MySQL, que se ejecutan de forma independiente.
- La demo web en HTML, CSS y JavaScript permite consultar la cartelera y simular reservas múltiples y su liberación. Parte de datos iniciales exportados desde Java y mantiene su propio estado en el navegador hasta que se recarga la página.
- El proyecto incluye 46 pruebas automatizadas, repartidas entre 39 pruebas JUnit del dominio Java ejecutadas con Maven y 7 de la simulación web ejecutadas con Node.js.
- La tarjeta usa la captura real de la cartelera con el encuadre 16:9 de la cuadrícula. La ficha muestra la cartelera completa y la captura de la reserva múltiple, con enlaces a la demo pública en GitHub Pages y al repositorio original. La ruta `/proyectos/cine/` se conserva.

### 5.4. R&M Wiki

La edición modernizada amplía la entrega académica con un catálogo y fichas individuales conectados a The Rick and Morty API. Usa HTML, CSS y módulos de JavaScript para consultar la API REST.

- El catálogo permite buscar por nombre o ID, combinar los filtros de estado y especie y paginar. La consulta se conserva en la URL y los favoritos persisten en `localStorage`.
- La portada reutiliza la captura de escritorio del catálogo. La página de proyecto muestra el catálogo completo y la ficha de Rick Sanchez. Incluye los enlaces a la demo pública en GitHub Pages y al repositorio.
- El proyecto se presenta como no oficial y atribuye los datos y retratos a [The Rick and Morty API](https://rickandmortyapi.com/). La API distingue su licencia de los derechos de los retratos y datos de la serie. La autorización para redistribuir las imágenes de las capturas queda pendiente de verificar.

### 5.5. Frontend Gallery

La galería reúne siete maquetaciones responsive de origen académico en un único proyecto. Horno Real y Barlovento usan CSS nativo, con CSS Grid en el catálogo de Barlovento. Vivero Brote y Nómada Coworking usan Bootstrap y CSS propio. Biciclo, Zenit y Brote usan Tailwind CSS.

La tarjeta usa la portada original de Frontend Gallery, con el recorte 16:9 alineado arriba para conservar el encabezado. La ficha muestra la portada completa y tres capturas con su tecnología indicada al pie. Los ejemplos son Barlovento para CSS Grid, Nómada Coworking para Bootstrap y Biciclo para Tailwind CSS. La demo pública permite recorrer las siete maquetaciones y el repositorio contiene el código y los créditos de los recursos.

### 5.6. Futuras incorporaciones y reservas

- Proyecto final de 2.º DAW en PHP: segundo proyecto destacado cuando esté terminado. Hasta entonces, mostrar los conocimientos de PHP, PDO y Laravel en la trayectoria, no inventar una aplicación o demo.
- WordPress solo como conocimiento adquirido.
- Trofeo Rector en reserva como evidencia de modelado relacional; no proyecto independiente (solapa con Kino/GymBook).
- No incluir trabajos del profesor como propios (STEMairlines es ejemplo docente). No incluir ejercicios redundantes sin valor diferencial.

## 6. Trayectoria y contenido personal

Línea vertical con tarjetas alternadas en escritorio y una columna legible en pantallas pequeñas. Las tarjetas siguen el mismo orden vertical en ambos formatos, sin fechas visibles.

- **Próxima etapa — ¿Tu empresa?** La tarjeta con borde discontinuo abre la trayectoria y muestra solo la categoría y el título.
- **Desarrollo de Aplicaciones Web — formación en curso.** Escuela Arte Granada · Escuela STEM Granada. La descripción resume el desarrollo frontend y backend con JavaScript, Java, Spring Boot, PHP y Laravel, bases de datos SQL, APIs REST, Git y Docker.
- **Inglés · Nivel C1.** Tarjeta independiente de idiomas.
- **Administrativo — Centro Residencial de Mayores EntreÁlamos.** Gestión administrativa, contable y documental, facturación, procesos internos y atención al cliente.
- **Grado en Economía — Universidad de Granada.** Formación universitaria y capacidad analítica.

Sobre mí resume la formación en Economía y DAW y la experiencia profesional previa. «Desarrollo web» y «administrativo» se resaltan en el párrafo de experiencia. «Inglés · C1 Advanced (Cambridge)» conserva su destaque visual.

Contacto y el hero comparten los enlaces a GitHub y LinkedIn. El pie de página muestra «jcldotdev» como enlace a GitHub y «Volver arriba». Los créditos de los iconos se consultan desde el README y los avisos se distribuyen en `public/licenses/`.

## 7. Movimiento, accesibilidad y rendimiento

- CSS para efectos simples; GSAP + ScrollTrigger para animación vinculada al scroll cuando aporte valor. Lenis es opcional: no añadir más de una solución de smooth scroll.
- No implementar intro obligatoria, bloqueo de scroll ni carrusel horizontal forzado de proyectos. Una transición debe mejorar la experiencia, no ralentizar el acceso a la información.
- Respetar prefers-reduced-motion; proporcionar equivalentes estáticos funcionales. No depender de hover, color o animación para comunicar información.
- HTML semántico, contraste, foco visible, navegación por teclado, etiquetas accesibles, texto alternativo y orden de lectura coherente.
- El primer enlace al navegar con teclado permite saltar al contenido principal. La muestra del sistema de diseño se sirve solo en desarrollo.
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

- Diferenciar sutilmente las secciones.
- Incorporar animaciones de entrada durante el scroll.
- Realizar una revisión estética global cuando estén incorporados los proyectos reales.
- Incorporar los logotipos oficiales de Spring Boot y Docker cuando se cuente con autorización para su uso.
