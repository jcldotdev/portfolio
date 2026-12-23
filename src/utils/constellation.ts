interface Star {
  x: number;
  y: number;
  originX: number;
  originY: number;
  phase: number;
  speed: number;
  size: number;
  light: number;
}

interface Wave {
  x: number;
  y: number;
  age: number;
}

function createStars(width: number, height: number): Star[] {
  const count = Math.min(420, Math.round(width * height / 3300));
  return Array.from({ length: count }, () => {
    const x = Math.random() * width;
    const y = Math.random() * height;
    return {
      x, y, originX: x, originY: y,
      phase: Math.random() * Math.PI * 2,
      speed: 0.32 + Math.random() * 0.32,
      size: 0.65 + Math.random() ** 2 * 1.25,
      light: 0,
    };
  });
}

interface Connection {
  start: Star;
  end: Star;
}

// Elegimos las parejas al redimensionar y actualizamos la geometría y la opacidad al dibujar.
function connectStars(stars: Star[], range: number) {
  const links: Connection[] = [];
  for (let i = 0; i < stars.length; i++) {
    const start = stars[i];
    let neighbors = 0;
    for (let j = i + 1; j < stars.length; j++) {
      const end = stars[j];
      if (Math.hypot(end.x - start.x, end.y - start.y) > range + 12) continue;
      links.push({ start, end });
      if (links.length === stars.length) return links;
      neighbors++;
      if (neighbors === 2) break;
    }
  }
  return links;
}

function drawConnections(ctx: CanvasRenderingContext2D, links: Connection[], ink: string, range: number) {
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = ink;
  for (const { start, end } of links) {
    const distance = Math.hypot(end.x - start.x, end.y - start.y);
    if (distance >= range) continue;
    const proximity = 1 - (distance / range) ** 2;
    const light = Math.max(start.light, end.light);
    ctx.globalAlpha = proximity * (0.2 + light * 0.58);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }
}

function drawStars(ctx: CanvasRenderingContext2D, stars: Star[], ink: string) {
  ctx.fillStyle = ink;
  for (const star of stars) {
    const radius = (star.size + star.light * 1.2) * (star.light > 0 ? 1.25 : 1);
    if (star.light > 0) {
      ctx.globalAlpha = star.light * 0.22;
      ctx.beginPath();
      ctx.arc(star.x, star.y, radius + 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = Math.min(1, 0.2 + star.size * 0.19 + star.light * 0.98);
    ctx.beginPath();
    ctx.arc(star.x, star.y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function mountConstellation(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ctx = context;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let stars: Star[] = [];
  let links: Connection[] = [];
  let range = 0;
  let wave: Wave | null = null;
  let previewColor = '';
  let hovered: HTMLElement | null = null;
  let focused: HTMLElement | null = null;
  let active: HTMLElement | null = null;
  let width = 0;
  let height = 0;
  let ink = '';
  const filter = document.getElementById('project-filter');
  let filterColor = filter?.dataset.filterColor ?? '';
  let frame = 0;
  let previous = 0;
  let time = 0;

  function preview(key: HTMLElement | null) {
    if (key === active) return;
    active = key;
    previewColor = key?.style.getPropertyValue('--technology-color').trim() ?? '';
    wave = null;
    if (key && !reduced.matches && !document.hidden) {
      const bounds = key.getBoundingClientRect();
      const area = canvas.getBoundingClientRect();
      wave = {
        x: bounds.left + bounds.width / 2 - area.left,
        y: bounds.top - area.top,
        age: 0,
      };
    }
    // El color se pinta incluso cuando no hay bucle de movimiento.
    updateInk();
  }

  function paint(dt: number) {
    if (document.hidden) return;
    time += dt;
    const reach = Math.hypot(width, height);
    if (wave) {
      wave.age += dt;
      if (wave.age > 1.2) wave = null;
    }
    for (const star of stars) {
      const angle = time * star.speed + star.phase;
      star.x = star.originX + Math.sin(angle) * 15;
      star.y = star.originY + Math.cos(angle * 0.8) * 12;
      star.light = previewColor ? 0.65 : filterColor ? 0.4 : 0;
      if (wave) {
        const distance = Math.hypot(star.x - wave.x, star.y - wave.y);
        star.light = Math.max(star.light, 1 - Math.abs(distance - wave.age * reach) / 280);
      }
    }
    ctx.clearRect(0, 0, width, height);
    drawConnections(ctx, links, ink, range);
    drawStars(ctx, stars, ink);
  }

  function tick(now: number) {
    const elapsed = now - previous;
    if (elapsed >= 1000 / 30 - 1) {
      paint(Math.min(elapsed / 1000, 0.08));
      previous = now;
    }
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    wave = null;
    if (document.hidden) return;
    if (reduced.matches) {
      paint(0);
      return;
    }
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    stars = createStars(width, height);
    range = width < 600 ? 76 : 94;
    links = connectStars(stars, range);
    wave = null;
    paint(0);
    canvas.dataset.ready = '';
  }

  function updateInk() {
    const color = previewColor || filterColor;
    const dark = (document.documentElement.dataset.theme ?? (systemTheme.matches ? 'dark' : 'light')) === 'dark';
    const contrast = dark ? 'white 16%' : 'black 36%';
    ink = color ? `color-mix(in srgb, ${color}, ${contrast})` : getComputedStyle(canvas).color;
    paint(0);
  }

  function updateFilter() {
    filterColor = filter?.dataset.filterColor ?? '';
    updateInk();
  }

  for (const key of document.querySelectorAll<HTMLElement>('[data-technology]')) {
    key.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hovered = key;
      preview(key);
    }, options);
    key.addEventListener('pointerleave', () => {
      hovered = null;
      preview(focused);
    }, options);
    key.addEventListener('focus', () => {
      if (!key.matches(':focus-visible')) return;
      focused = key;
      preview(key);
    }, options);
    key.addEventListener('blur', () => {
      focused = null;
      preview(hovered);
    }, options);
  }

  reduced.addEventListener('change', syncMotion, options);
  document.addEventListener('visibilitychange', syncMotion, options);
  systemTheme.addEventListener('change', updateInk, options);
  const theme = new MutationObserver(updateInk);
  theme.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  const filterChanges = new MutationObserver(updateFilter);
  if (filter) filterChanges.observe(filter, { attributeFilter: ['data-filter-color'] });
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  updateInk();
  syncMotion();

  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    size.disconnect();
    theme.disconnect();
    filterChanges.disconnect();
  };
}
