# AGENTS.md — Portfolio

## Contexto y prioridad

Este repositorio contiene el portfolio profesional de Javier Cabrera Linares. Trabajamos de forma incremental, con Codex en VS Code, siguiendo las decisiones aprobadas por el titular.

- Lee `DESIGN.md` antes de planificar o modificar UI, contenido, navegación o arquitectura. Es la referencia de producto y diseño. Lee también README y los archivos relevantes a la tarea.
- Respeta los requisitos explícitos del titular y el alcance del prompt. Si una nueva petición modifica una decisión, indícalo y actualiza la documentación relevante cuando esté autorizado.
- No implementes anticipadamente funcionalidades de fases posteriores. No conviertas una tarea pequeña en una refactorización global.
- Las referencias externas sirven como inspiración: crea una implementación propia; no copies diseños completos, código o activos ajenos sin verificar permisos, licencia y atribución.

## Forma de trabajo

1. Inspecciona el estado del repositorio y los archivos afectados. Conserva los cambios existentes del usuario.
2. Para cambios relevantes, comunica brevemente el plan y las decisiones técnicas.
3. Implementa el cambio mínimo que cumpla el objetivo, con código mantenible y comprensible para un estudiante de DAW.
4. Comprueba el resultado con comandos apropiados y revisa el diff. Corrige regresiones detectadas dentro del alcance.
5. Al terminar, resume en español los cambios, archivos afectados, comprobaciones realizadas y cualquier limitación o decisión no explícitamente indicada. Nunca digas que algo funciona si no se ha verificado.

Prioriza funcionalidad sencilla y defendible, después robustez y acabado. Si utilizas un concepto, patrón o dependencia que no conocemos, explica brevemente por qué y qué alternativa había. No inventes necesidades para justificar complejidad.

## Stack y organización

- Portfolio estático con Astro, TypeScript y Tailwind CSS v4 como base. Usa componentes Astro y HTML semántico por defecto.
- React solo si la interacción lo requiere; evita hidratar una página completa por un pequeño componente.
- CSS nativo para microinteracciones sencillas. SVG y Canvas cuando se justifiquen. GSAP/ScrollTrigger para animaciones deliberadas; Lenis y Three.js solo después de comprobar que aportan valor.
- Usa npm y conserva `package-lock.json`. Node 24 mediante NVM en el equipo del titular. Verifica compatibilidad de las dependencias; no actualices herramientas globales o paquetes no relacionados sin autorización.
- Organiza componentes, páginas, layouts, estilos, datos y utilidades según su responsabilidad. Mantén datos de proyectos, tecnologías y trayectoria reutilizables; evita duplicar datos entre tarjetas, filtros y enlaces.
- Centraliza tokens de diseño y tema, sin repetir valores arbitrarios ni inventar variantes de estilo. Mantén las rutas compatibles con despliegue estático y subruta de GitHub Pages.
- No incorporar backend, CMS, servicios externos, almacenamiento o analítica sin una necesidad aprobada. Los proyectos con backend tienen sus propios repositorios y despliegues.

## Interfaz, accesibilidad y rendimiento

- Sigue la estética y estructura de DESIGN.md; no sustituyas la dirección definida por una plantilla genérica.
- Temas claro, oscuro y sistema: persistencia, contraste, foco visible y ausencia de destellos de tema incorrecto. Diseñar y comprobar los tres.
- Semántica, responsive, navegación mediante teclado y táctil, alt informativo y nombres accesibles. No dependas solo de hover, color o animación.
- No bloquear scroll, retrasar el acceso al contenido ni forzar scroll horizontal. Respeta preferencias de movimiento reducido y ofrece una alternativa funcional.
- Optimiza imágenes y fuentes. Las animaciones deben tener un presupuesto razonable, evitar trabajo innecesario fuera de pantalla y liberar sus listeners/recursos.
- No utilizar imágenes generadas o de terceros como capturas de trabajos reales. Los placeholders de desarrollo deben identificarse; nunca convertirlos en resultados publicados.

## Veracidad, seguridad y privacidad

- Distingue versión académica y mejoras posteriores. No atribuyas conocimientos, experiencia, resultados de pruebas, funciones, integraciones o despliegues no comprobados. No muestres trabajos del profesor como propios.
- Mantén los ZIP/7z de la academia y los proyectos originales fuera de este repositorio. No sobrescribas originales ni modifiques otros proyectos sin autorización expresa.
- No incluir fotografía personal original, teléfono, correo personal, CV, tokens, contraseñas, claves, archivos .env reales o datos de terceros en el repositorio, historial o sitio público. Usa valores de ejemplo sin secretos cuando sean necesarios.
- No publiques enlaces ficticios o botones «Demo» sin destino real. Verifica el perfil de LinkedIn y las URLs de los proyectos antes de utilizar enlaces definitivos.
- Revisa las licencias y condiciones de activos de terceros. Conserva avisos de licencia cuando corresponda.
- Limita modificaciones al repositorio abierto. Antes de ejecutar una acción destructiva, alterar archivos externos, enviar datos privados o instalar una herramienta global, solicita autorización.

## Git, comprobaciones y entregas

- Repositorio: jcldotdev/portfolio; rama inicial main. No ejecutar commit, push, creación/borrado de ramas, rebase, force-push, publicación o despliegue sin petición explícita del titular.
- No usar comandos que descarten cambios del usuario, como reset --hard o clean -fd, sin permiso explícito.
- Antes y después de una tarea, revisar `git status` y los cambios relevantes. No incluir node_modules, dist, cachés ni configuraciones privadas.
- Tras cambios de código, ejecutar los scripts disponibles y pertinentes: comprobación de tipos/Astro, compilación, lint y pruebas según exista soporte. No instalar un sistema de testing entero por una tarea que no lo requiere.
- Para UI, verificar con la página real cuando sea posible: tema, tamaños, accesibilidad básica e interacción. Si no se puede comprobar en navegador, decirlo y proporcionar pasos manuales.
- Mantener README y documentación de decisiones cuando cambie la forma de ejecutar o mantener el proyecto.
- Facilitar revisiones pequeñas y commits coherentes realizados por el titular; nunca ocultar problemas pendientes.
