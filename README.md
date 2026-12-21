# portfolio

Portfolio profesional de Javier Cabrera Linares.

## Muestra del sistema de diseño

Ejecuta `npm run dev` y abre `/diseno/`. La página permite revisar los colores,
la tipografía y los controles en los tres modos de apariencia. Elimina esta
página temporal antes de publicar el portfolio.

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
el identificador en `detail.id`. El filtro de proyectos se controla mediante
el fragmento de la URL. Los enlaces siguen funcionando sin JavaScript y la
lista de proyectos se muestra completa en ese caso.

Los iconos locales están en `public/icons/technologies/`. Sus orígenes y
licencias figuran en `public/licenses/technology-icons.txt`.
