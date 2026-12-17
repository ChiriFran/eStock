const BLOG_POSTS = [
  {
    slug: "lo-que-hay-detras-de-una-tienda-online-gratuita",
    title: "¿Qué hay detrás de una tienda online gratuita? Lo que conviene mirar antes de elegir",
    category: "Ecommerce",
    excerpt: "Empezar gratis puede ser tentador, pero hay límites de SEO, diseño, costos ocultos y rendimiento que conviene evaluar antes de elegir plataforma.",
    date: "2026-12-17",
    dateLabel: "17 de diciembre de 2026",
    readingTime: "6 min de lectura",
    image: "img/mockup-phone.png",
    tags: ["tienda online", "ecommerce", "plataformas", "seo", "costos"],
  },
  {
    slug: "como-crear-contenido-con-ia-para-tu-ecommerce",
    title: "¿Cómo crear contenido con IA para tu ecommerce? Guía básica para emprendedores",
    category: "Marketing digital",
    categories: ["Marketing digital", "IA en buscadores"],
    excerpt: "Guía práctica para usar la IA como complemento de tu tienda online: qué contenido crear, cómo pedirlo y cómo mantener la voz de tu marca.",
    date: "2026-12-14",
    dateLabel: "14 de diciembre de 2026",
    readingTime: "6 min de lectura",
    image: "assets/contenido-ig-2v2.png",
    tags: ["ia", "contenido", "marketing digital", "emprendedores", "ecommerce", "redes sociales"],
  },
  {
    slug: "mixing-nuts-seo-local-ia-en-buscadores",
    title: "¿Cómo posicionar una tienda online en Google y en la IA? Caso Mixing Nuts",
    category: "Casos de éxito",
    categories: ["Casos de éxito", "Marketing digital", "IA en buscadores"],
    excerpt: "Caso real: en 2 meses, Mixing Nuts posicionó en el Top 3 de Google y apareció como primera opción en la respuesta de IA para una búsqueda clave en Zona Norte.",
    date: "2026-12-09",
    dateLabel: "9 de diciembre de 2026",
    readingTime: "7 min de lectura",
    image: "img/mixing-nuts-google-ia.jpg",
    tags: ["seo local", "ia en buscadores", "marketing digital", "casos de exito", "google", "tienda online", "mixing nuts"],
  },
  {
    slug: "ia-en-buscadores-caso-safeoil",
    title: "¿Cómo hacer que tu marca aparezca en respuestas de IA? Caso Safe Oil",
    category: "IA en buscadores",
    excerpt: "Caso Safe Oil: contenido bien diagramado, rendimiento y SEO para aparecer en las respuestas de IA. Soluciones personalizadas para todo tipo de rubro.",
    date: "2026-11-30",
    dateLabel: "30 de noviembre de 2026",
    readingTime: "7 min de lectura",
    image: "assets/safeoil-ia.jpg",
    tags: ["ia", "buscadores", "seo", "safeoil", "contenido"],
  },
  {
    slug: "marketing-digital-y-redes-sociales-para-tu-negocio",
    title: "¿Cómo combinar marketing digital y redes sociales con tu ecommerce?",
    category: "Marketing digital",
    excerpt: "Sumá estrategia de redes, contenido y publicidad a tu tienda online para atraer más clientes y vender mejor, junto al equipo de mkt.digital.",
    date: "2026-10-15",
    dateLabel: "15 de octubre de 2026",
    readingTime: "6 min de lectura",
    image: "img/carla-logo.webp",
    tags: ["marketing digital", "redes sociales", "publicidad"],
  },
  {
    slug: "bawax-club-comunidad-suscripciones-y-escalado-en-ecommerce",
    title: "¿Cómo convertir una comunidad en suscripciones con tu ecommerce? Caso BAWAX",
    category: "Casos de éxito",
    excerpt: "Caso BAWAX: suscripciones automáticas, Mercado Pago y beneficios exclusivos integrados a su tienda online. Más de 60 miembros en solo 3 días.",
    date: "2026-10-15",
    dateLabel: "15 de octubre de 2026",
    readingTime: "5 min de lectura",
    image: "img/bawax-club.webp",
    tags: ["caso de exito", "suscripciones", "ecommerce", "comunidad"],
  },
  {
    slug: "como-organizar-el-stock-de-un-ecommerce",
    title: "¿Cómo organizar el stock de tu ecommerce y evitar errores de inventario?",
    category: "Gestión de stock",
    excerpt: "Un método simple para ordenar inventario, reducir quiebres de stock y vender con información confiable.",
    date: "2026-08-28",
    dateLabel: "28 de agosto de 2026",
    readingTime: "8 min de lectura",
    image: "img/scroll-section-admin.png",
    tags: ["stock", "operaciones", "ecommerce"],
  },
  {
    slug: "como-vender-mas-por-internet",
    title: "¿Cómo vender más por internet con tu ecommerce? 10 estrategias prácticas",
    category: "Ventas online",
    excerpt: "Diez mejoras concretas para atraer visitas de calidad, generar confianza y convertir más ventas online.",
    date: "2026-08-21",
    dateLabel: "21 de agosto de 2026",
    readingTime: "10 min de lectura",
    image: "img/scroll-section-ecom.png",
    tags: ["ventas", "conversion", "ecommerce"],
  },
  {
    slug: "tiendanube-vs-tienda-online-personalizada",
    title: "¿Tiendanube o una tienda online personalizada: qué opción conviene?",
    category: "Tiendanube",
    excerpt: "Comparamos costos, control, velocidad y posibilidades de crecimiento para elegir con criterio.",
    date: "2026-08-14",
    dateLabel: "14 de agosto de 2026",
    readingTime: "9 min de lectura",
    image: "assets/home-hero-test.png",
    tags: ["tiendanube", "plataformas", "ecommerce"],
  },
  {
    slug: "como-automatizar-pedidos-de-un-ecommerce",
    title: "¿Cómo automatizar los pedidos de un ecommerce para ahorrar tiempo y errores?",
    category: "Automatización",
    excerpt: "Qué tareas automatizar primero y cómo diseñar un flujo de pedidos que reduzca trabajo manual.",
    date: "2026-08-07",
    dateLabel: "7 de agosto de 2026",
    readingTime: "7 min de lectura",
    image: "img/scroll-section-pay.png",
    tags: ["automatizacion", "pedidos", "operaciones"],
  },
];

const HOME_FEATURED_SLUG = "marketing-digital-y-redes-sociales-para-tu-negocio";

function shortRead(post) {
  return post.readingTime.replace(" de lectura", "");
}

function postCategories(post) {
  return Array.isArray(post.categories) && post.categories.length ? post.categories : [post.category];
}

function hasCategory(post, category) {
  return postCategories(post).includes(category);
}

function postCard(post) {
  const inBlog = window.location.pathname.includes("/blog/");
  const assetPrefix = inBlog ? "../" : "./";
  const postPrefix = inBlog ? "./posts/" : "./blog/posts/";
  const href = `${postPrefix}${post.slug}.html`;
  return `<a class="post-card" href="${href}">
    <div class="post-card__top">
      <span class="blog-tag">${post.category}</span>
      <span class="post-card__thumb"><img src="${assetPrefix}${post.image}" alt="" loading="lazy"></span>
    </div>
    <h3 class="post-card__title">${post.title}</h3>
    <p class="post-card__excerpt">${post.excerpt}</p>
    <div class="post-card__foot">
      <span class="blog-meta"><time datetime="${post.date}">${post.dateLabel}</time><span aria-hidden="true">·</span><span>${shortRead(post)}</span></span>
      <span class="post-card__arrow" aria-hidden="true">→</span>
    </div>
  </a>`;
}

function renderCards(container, posts) {
  if (container) container.innerHTML = posts.map(postCard).join("");
}

function homeFeaturedCard(post, assetPrefix, postPrefix) {
  const href = `${postPrefix}${post.slug}.html`;
  return `<article class="blog-featured">
    <div class="blog-featured__body">
      <span class="blog-tag">${post.category}</span>
      <h3 class="blog-featured__title"><a href="${href}">${post.title}</a></h3>
      <p class="blog-featured__excerpt">${post.excerpt}</p>
      <div class="blog-featured__foot">
        <span class="blog-meta"><time datetime="${post.date}">${post.dateLabel}</time><span aria-hidden="true">·</span><span>${shortRead(post)}</span></span>
        <a class="blog-link" href="${href}">Leer artículo <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <a class="blog-featured__media" href="${href}" tabindex="-1" aria-hidden="true"><img src="${assetPrefix}${post.image}" alt="" loading="lazy"></a>
  </article>`;
}

function homePreviewCard(post, assetPrefix, postPrefix) {
  const href = `${postPrefix}${post.slug}.html`;
  return `<a class="blog-preview-card" href="${href}">
    <span class="blog-preview-card__media">
      <img src="${assetPrefix}${post.image}" alt="" loading="lazy">
      <span class="blog-preview-card__arrow" aria-hidden="true">↗</span>
    </span>
    <span class="blog-preview-card__body">
      <span class="blog-tag">${post.category}</span>
      <h3 class="blog-preview-card__title">${post.title}</h3>
      <span class="blog-meta"><time datetime="${post.date}">${post.dateLabel}</time><span aria-hidden="true">·</span><span>${shortRead(post)}</span></span>
    </span>
  </a>`;
}

function initBlogRail(container) {
  const track = container.querySelector("[data-blog-rail-track]");
  const prev = container.querySelector("[data-blog-rail-prev]");
  const next = container.querySelector("[data-blog-rail-next]");
  if (!track || !prev || !next) return;

  const step = () => {
    const card = track.querySelector(".blog-preview-card");
    if (!card) return track.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  const syncButtons = () => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth - 1);
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= maxScroll;
  };

  prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
  next.addEventListener("click", () => track.scrollBy({ left: step() }));
  track.addEventListener("scroll", syncButtons, { passive: true });
  window.addEventListener("resize", syncButtons);
  syncButtons();
}

function animateHomeBlog() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  if (typeof gsap.registerPlugin === "function") gsap.registerPlugin(ScrollTrigger);
  const section = document.querySelector(".home-blog-section");
  if (!section) return;

  const eyebrow = section.querySelector(".home-blog-eyebrow");
  const heading = section.querySelector(".home-blog-heading h2");
  const intro = section.querySelector(".home-blog-intro p");
  const allLink = section.querySelector(".home-blog-all");
  const featured = section.querySelector(".blog-featured");
  const railLabel = section.querySelector(".home-blog-rail__label");
  const previewCards = section.querySelectorAll(".blog-preview-card");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      once: true,
    },
  });

  if (eyebrow) {
    tl.from(eyebrow, { opacity: 0, y: 10, duration: 0.3, ease: "power2.out" });
  }
  if (heading) {
    tl.from(heading, { opacity: 0, y: 20, duration: 0.4, ease: "power3.out" }, "-=0.15");
  }
  if (intro) {
    tl.from(intro, { opacity: 0, y: 14, duration: 0.3, ease: "power2.out" }, "-=0.25");
  }
  if (allLink) {
    tl.from(allLink, { opacity: 0, y: 10, duration: 0.25, ease: "power2.out" }, "-=0.2");
  }
  if (featured) {
    tl.from(featured, { opacity: 0, y: 22, duration: 0.45, ease: "power3.out" }, "-=0.15");
  }
  if (railLabel) {
    tl.from(railLabel, { opacity: 0, y: 10, duration: 0.25, ease: "power2.out" }, "-=0.25");
  }
  if (previewCards.length) {
    tl.from(previewCards, { opacity: 0, y: 16, stagger: 0.08, duration: 0.35, ease: "power2.out" }, "-=0.15");
  }
}

function renderHomeFeatured(container, posts) {
  if (!container) return;
  const inBlog = window.location.pathname.includes("/blog/");
  const assetPrefix = inBlog ? "../" : "./";
  const postPrefix = inBlog ? "./posts/" : "./blog/posts/";
  const featured = posts.find((post) => post.slug === HOME_FEATURED_SLUG) || posts[0];
  const rest = posts.filter((post) => post.slug !== featured.slug);

  container.innerHTML =
    homeFeaturedCard(featured, assetPrefix, postPrefix) +
    `<section class="home-blog-rail" aria-label="Más artículos del blog">
      <div class="home-blog-rail__head">
        <p class="home-blog-rail__label">Seguir leyendo <span>${rest.length} artículos</span></p>
        <div class="home-blog-rail__nav">
          <button class="home-blog-rail__btn" type="button" data-blog-rail-prev aria-label="Ver artículos anteriores">←</button>
          <button class="home-blog-rail__btn" type="button" data-blog-rail-next aria-label="Ver artículos siguientes">→</button>
        </div>
      </div>
      <div class="home-blog-rail__track" data-blog-rail-track tabindex="0" role="region" aria-label="Artículos del blog">
        ${rest.map((post) => homePreviewCard(post, assetPrefix, postPrefix)).join("")}
      </div>
      <p class="home-blog-rail__hint" aria-hidden="true">Deslizá para ver más artículos →</p>
    </section>`;

  initBlogRail(container);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => animateHomeBlog());
  });
}

function initBlog() {
  renderHomeFeatured(document.querySelector("[data-featured-posts]"), BLOG_POSTS);
  const grid = document.querySelector("[data-post-grid]");
  if (!grid) return;
  const filters = document.querySelector("[data-blog-filters]");
  renderCards(grid, BLOG_POSTS);
  filters?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    filters.querySelectorAll("button").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    const category = button.dataset.category;
    renderCards(grid, category === "Todas" ? BLOG_POSTS : BLOG_POSTS.filter((post) => hasCategory(post, category)));
  });
}

document.addEventListener("DOMContentLoaded", initBlog);
