# Portfolio de Javier Cabrera Linares

Portfolio estático creado con Astro, TypeScript y Tailwind CSS v4. Reúne
cinco proyectos de desarrollo web, sus fichas y la trayectoria profesional.
GymBook es el proyecto destacado. Las imágenes y fuentes se sirven localmente.

## Desarrollo local

Usa Node.js 24 y npm. Instala las dependencias e inicia Astro desde la raíz.

```sh
npm ci
npm run dev
```

Abre la URL que muestra Astro. Estos comandos comprueban los tipos y permiten
previsualizar la compilación local.

```sh
npm run check
npm run build
npm run preview
```

## Compilación para GitHub Pages

El [workflow de Pages](.github/workflows/pages.yml) consulta el origen y la
subruta en GitHub Pages y los pasa a Astro como `--site` y `--base`. En el
repositorio `jcldotdev/portfolio`, la URL inicial prevista es
`https://jcldotdev.github.io/portfolio/`. Puedes reproducir esa compilación
en local.

```sh
npm run build -- --site https://jcldotdev.github.io --base /portfolio/
npm run preview -- --base /portfolio/
```

Abre `/portfolio/` en la URL de `preview`. El directorio `dist/` contiene
las páginas, los recursos y los avisos de licencia, y queda fuera de Git.
Las URL canónicas y los metadatos de redes sociales usan el origen y la
subruta de la compilación.

### Primera publicación

1. Revisa los puntos de [Antes de publicar](#antes-de-publicar).
2. En el repositorio de GitHub, selecciona **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Cuando el workflow esté en `main`, abre **Actions → Publicar portfolio en GitHub Pages → Run workflow** y selecciona `main`. Deja `publish` desmarcado para comprobar el flujo y generar el artefacto.
4. Cuando quieras publicar, vuelve a ejecutarlo en `main` con `publish` marcado. El trabajo de despliegue usa únicamente el artefacto de esa ejecución. La URL aparece en el entorno `github-pages`.

El workflow es manual. En cada ejecución instala las dependencias con
`npm ci`, ejecuta `npm run check` y sube únicamente `dist/`.
[Flujos personalizados de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

### Dominio personalizado

Configura **Settings → Pages → Custom domain** y añade los registros DNS
que indica GitHub para tu tipo de dominio. Tras verificar el dominio, activa
**Enforce HTTPS** cuando esté disponible y vuelve a ejecutar el workflow.
GitHub Pages proporcionará el origen del dominio y la compilación usará
`/` como base. Las rutas y los recursos se ajustan mediante `BASE_URL`.
La publicación con Actions prescinde de un archivo `CNAME` en el repositorio.
[Configurar un dominio personalizado en GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

Para comprobar el resultado desde la raíz en local, usa el dominio que
corresponda en lugar de `portfolio.example`.

```sh
npm run build -- --site https://portfolio.example --base /
npm run preview -- --base /
```

## Muestra del sistema de diseño

Con `npm run dev`, abre `/diseno/` para revisar los colores, la tipografía y
los controles. Esta muestra solo se sirve en desarrollo. La primera visita
sigue la preferencia del sistema hasta que se pulsa el botón de tema. Se
puede volver al modo del sistema borrando la preferencia `portfolio-theme`
del almacenamiento local del navegador.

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

React y TypeScript llevan a GymBook. Astro lleva a la nota técnica del
propio portfolio. Las teclas sin un proyecto asociado tienen como destino
la formación en DAW.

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

La preferencia de tema se guarda en el navegador. El portfolio carece de
servicios de analítica y de formularios de recogida de datos.

## Antes de publicar

- Confirma la URL definitiva, revisa el perfil de LinkedIn en una sesión
  normal y usa la compilación con la subruta correspondiente.
- Las capturas de R&M Wiki incluyen retratos de terceros. La atribución se
  conserva en la ficha. Revisa el permiso de reutilización de esas imágenes
  antes de publicar. [Créditos de la API](https://rickandmortyapi.com/about)
