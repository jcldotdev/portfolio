# portfolio

Portfolio profesional de Javier Cabrera Linares.

## Muestra del sistema de diseño

Ejecuta `npm run dev` y abre `/diseno/`. La página permite revisar los colores,
la tipografía y los controles en claro y oscuro. La primera visita sigue la
preferencia del sistema hasta que se pulsa el botón de tema. Elimina esta página
temporal antes de publicar el portfolio.

Los tokens de `src/styles/global.css` se usan mediante utilidades de Tailwind
como `bg-surface`, `border-line` y `text-muted`. La cuadrícula de espaciado es de
4 px, el borde base de Tailwind es de 1 px, las esquinas de 8 y 12 px y el
contenedor tiene un máximo de 1280 px con el tamaño de fuente raíz predeterminado.

Manrope e IBM Plex Mono se sirven localmente. Sus avisos y licencias SIL Open
Font License 1.1 están en `public/licenses/`.

## Teclas de tecnologías

El catálogo está en `src/data/technologies.ts`. Los destinos se obtienen de
`src/data/projects.ts`. El campo `relatedTechnologies` permite registrar
evidencias complementarias, como SQL a través de JPA en GymBook.

Cada tecla usa un enlace interno y emite el evento `technology-select` con
el identificador en `detail.id`. El fragmento de la URL activa el filtro de
proyectos. Al navegar entre secciones se mantiene el filtro en la página
actual. «Ver todos los proyectos» recupera la lista completa. Los enlaces
siguen funcionando sin JavaScript y la lista se muestra completa en ese caso.

Los SVG de Java y SQL se importan desde `src/assets/technologies/`. Los demás
iconos locales están en `public/icons/technologies/`. Los [créditos de los
iconos](public/licenses/technology-icons.txt), incluidos los de GitHub y
LinkedIn, se distribuyen con los [avisos de licencia](public/licenses/).

## Comprobación de la constelación

Repite estas comprobaciones en la portada con `npm run dev` y después con
`npm run build` y `npm run preview`.

1. Compara dos capturas de la misma zona con tres segundos de diferencia,
   sin recargar. Comprueba el desplazamiento de las estrellas y de sus líneas.
2. Usa la pausa junto al botón de tema. Las posiciones deben quedar fijas,
   pero el cursor y la tecla Tab deben seguir cambiando el color del fondo.
3. Activa HTML, recorre las secciones y vuelve a Proyectos. El fondo debe
   conservar el color de HTML hasta pulsar «Ver todos los proyectos».
4. Comprueba ambos temas y la preferencia del sistema. Con movimiento
   reducido, el botón de pausa queda deshabilitado y el color sigue activo.

## Fichas de proyectos

Edita `src/data/projects.ts` para actualizar el listado y el detalle juntos.
Los identificadores `proyecto-...` son también los anclajes de la portada.
Astro usa el texto que sigue al prefijo para generar cada ruta de detalle.

Para incorporar capturas reales, impórtalas desde `src/assets/` y añade
`cover` para la portada o `gallery` para las capturas adicionales. Cada imagen
incluye el archivo importado en `src` y una descripción en `alt`. Las fichas
también admiten `context`, `features` y `technicalNotes`. Añade `repository`
y `demo` una vez comprobados sus enlaces.
