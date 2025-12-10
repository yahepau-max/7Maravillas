// main.js - genera tarjetas en index y blog
document.addEventListener('DOMContentLoaded', ()=> {
  const cardsContainer = document.getElementById('cardsContainer');
  const blogContainer = document.getElementById('blogContainer');
  const heroBanner = document.getElementById('heroBanner');

  // Generar tarjetas de maravillas
  if (cardsContainer) {
    maravillas.forEach(m => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <img data-src="${m.imagen}" alt="${m.nombre}" class="lazy">
        <div class="card-content">
          <h3>${m.nombre}</h3>
          <p>${m.descripcion}</p>
          <div class="card-actions">
            <button class="btn primary" onclick="verMas('${m.slug}')">Ver más</button>
            <a class="btn ghost" href="guias.html#${m.slug}">Iniciar Guía</a>
          </div>
        </div>
      `;
      cardsContainer.appendChild(card);
    });
  }

  // Generar tarjetas de blog
  if (blogContainer) {
    // Render as guide-style visual cards for a more creative layout
    blogs.forEach(b => {
      const el = document.createElement('article');
      el.className = 'guide-card simple';
      el.innerHTML = `
        <a class="guide-link" href="blog.html#${b.slug}" aria-label="Abrir blog ${b.titulo}">
          <picture>
            <img data-src="${b.img}" alt="${b.titulo}" class="lazy guide-img" />
          </picture>
          <div class="guide-foreground">
            <h3>${b.titulo}</h3>
            <p class="muted small">${b.excerpt}</p>
            <div class="guide-cta">
              <span class="btn primary">Leer</span>
            </div>
          </div>
        </a>
      `;
      blogContainer.appendChild(el);
    });
  }

  // Lazy images simple
  const lazyImages = document.querySelectorAll('img.lazy');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        obs.unobserve(img);
      }
    });
  }, {rootMargin: '200px'});
  lazyImages.forEach(img => obs.observe(img));

  // Hero simple carousel (solo si existe el banner en esta página)
  if (heroBanner) {
    const heroImages = [
      'assets/images/acerca.avif',
      'assets/images/jardinesbabilonia.webp',
      'assets/images/colosorodas.jpg'
    ];
    let heroIndex = 0;

    function setHeroImage(index){
      heroIndex = (index + heroImages.length) % heroImages.length;
      heroBanner.classList.remove('hero-slide');
      // forzar reflujo para reiniciar la animación
      void heroBanner.offsetWidth;
      heroBanner.src = heroImages[heroIndex];
      heroBanner.classList.add('hero-slide');
    }

    const prevBtn = document.querySelector('.hero-arrow-left');
    const nextBtn = document.querySelector('.hero-arrow-right');
    prevBtn?.addEventListener('click', () => setHeroImage(heroIndex - 1));
    nextBtn?.addEventListener('click', () => setHeroImage(heroIndex + 1));

    // iniciar con la primera imagen explícitamente
    setHeroImage(0);

    // cambio automático suave
    setInterval(() => {
      setHeroImage(heroIndex + 1);
    }, 9000);
  }

  // Blog modal handlers (if blogModal exists on this page)
  const blogModal = document.getElementById('blogModal');
  const blogBody = document.getElementById('blogModalBody');
  const closeBlogBtn = document.getElementById('closeBlogModal');

  if (blogModal && blogContainer) {
    // delegate clicks on blogContainer to open modal
    blogContainer.addEventListener('click', function(e){
      const link = e.target.closest('.guide-link');
      if (!link) return;
      e.preventDefault();
      const href = link.getAttribute('href') || '';
      // extract slug from href (e.g. blog.html#slug)
      const parts = href.split('#');
      const slug = parts[1] || null;
      openBlogPost(slug || null, link);
    });

    // Close handlers
    closeBlogBtn?.addEventListener('click', closeBlog);
    blogModal.addEventListener('click', (ev)=> { if (ev.target === blogModal) closeBlog(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && blogModal.getAttribute('aria-hidden') === 'false') closeBlog(); });
  }

  // Modal close handler if modal exists on this page
  const cardModal = document.getElementById('cardModal');
  if (cardModal) {
    const closeBtn = document.getElementById('closeCardModal');
    const closeModal = () => {
      // restore scrolling
      document.body.style.overflow = '';
      cardModal.classList.add('closing');
      cardModal.classList.remove('open');
      // add leave classes for animation
      cardModal.classList.add('overlay-leave');
      const content = cardModal.querySelector('.modal-content');
      content.classList.add('modal-content-leave');
    };

    closeBtn.addEventListener('click', closeModal);
    cardModal.addEventListener('click', e => {
      if (e.target === cardModal) closeModal();
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && cardModal.classList.contains('open')) closeModal();
    });

    // When leave animation ends, hide modal
    cardModal.addEventListener('animationend', e => {
      if (cardModal.classList.contains('closing')) {
        // reset classes and hide
        cardModal.classList.remove('closing','overlay-leave');
        const content = cardModal.querySelector('.modal-content');
        content.classList.remove('modal-content-leave');
        cardModal.setAttribute('aria-hidden','true');
      }
    });
  }
});

// función global usada por botones
function verMas(slug) {
  // If cardModal exists on the page, open modal with details; otherwise fallback to page
  const cardModal = document.getElementById('cardModal');
  const m = maravillas.find(x => x.slug === slug || x.nombre === slug);
  if (!m) return;

  if (!cardModal) {
    window.location.href = `maravilla.html?name=${slug}`;
    return;
  }

  const body = document.getElementById('cardModalBody');
  // build modal HTML (gallery removed; timeline expanded with thumbnails and extra context)
  body.innerHTML = `
    <div class="modal-detail">
      <div class="modal-header">
        <img src="${m.imagen}" alt="${m.nombre}" class="modal-cover" loading="lazy"/>
        <div class="modal-head-info">
          <h2>${m.nombre}</h2>
          <p class="subtitle">${m.descripcion}</p>
          <p class="meta">Ubicación: ${m.coords ? m.coords.join(', ') : 'Desconocida'}</p>
        </div>
      </div>

      <div class="modal-divider"></div>

      <div class="modal-intro">
        <p>${m.intro}</p>
        <p class="muted">Consejo de exploración: consulta la línea del tiempo y las curiosidades para obtener más contexto histórico y cultural.</p>
      </div>

      <h3>Línea del tiempo</h3>
      <div class="timeline">
        ${m.timeline.map(t => `
          <div class="timeline-item">
            <div class="timeline-body">
              <strong>${t.año}</strong>
              <p class="tl-text">${t.texto}</p>
              <p class="tl-extra">Contexto adicional: ${t.texto} — investigaciones y datos relevantes para entender mejor este hito.</p>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="modal-divider"></div>

      <h3>Arquitectura y técnica</h3>
      <p>Los detalles arquitectónicos muestran una combinación de innovación técnica y refinamiento estético. Elementos estructurales y ornamentales indican la pericia de los constructores y las técnicas de organización del trabajo empleadas en su edificación.</p>
      <h3>Curiosidades</h3>
      <ul>${m.curiosidades.map(c => `<li>${c}</li>`).join('')}</ul>
      <div class="modal-actions">
        <a class="btn primary" href="guias.html#${m.slug}">Ir a guía</a>
      </div>
    </div>
  `;

  // lock body scrolling and open modal with animation classes
  document.body.style.overflow = 'hidden';
  cardModal.setAttribute('aria-hidden','false');
  cardModal.classList.remove('closing');
  cardModal.classList.add('open','modal-overlay-enter');
  const content = cardModal.querySelector('.modal-content');
  content.classList.remove('modal-content-leave');
  // ensure modal internal scroll starts at top
  content.scrollTop = 0;
  content.classList.add('modal-content-enter');
  // cleanup enter classes after animation
  content.addEventListener('animationend', function handler(){
    content.classList.remove('modal-content-enter');
    cardModal.classList.remove('modal-overlay-enter');
    content.removeEventListener('animationend', handler);
  });
}

// Open blog post in modal, or generate a random personal article if slug not found
function openBlogPost(slug, triggeredElement){
  const blogModal = document.getElementById('blogModal');
  const blogBody = document.getElementById('blogModalBody');
  if (!blogModal || !blogBody) {
    // fallback: navigate
    if (slug) window.location.href = `blog.html#${slug}`;
    return;
  }

  // find post
  const post = blogs.find(b => b.slug === slug);
  let article;
  if (post) {
    const author = randomPerson();
    article = {
      title: post.titulo,
      img: post.img,
      author: author.name,
      date: new Date().toLocaleDateString('es-ES'),
      intro: `${post.excerpt} — Un análisis detallado por ${author.name}, ${author.profesion} de ${author.ciudad}.`,
      content: [
        `<h3>Contexto histórico</h3><p>Este artículo sitúa "${post.titulo}" en su contexto histórico: origen, funciones y repercusiones. Se revisan fuentes primarias y estudios recientes para ofrecer una visión amplia.</p>`,
        `<h3>Investigaciones y hallazgos</h3><p>En las últimas décadas, la investigación ha empleado prospección geofísica, análisis estratigráfico y digitalización 3D. Estos métodos han permitido identificar patrones constructivos y fases de uso.</p>`,
        `<h3>Aspectos arquitectónicos y técnicos</h3><p>Se discuten técnicas constructivas, materiales empleados y soluciones estructurales. También se comparan con ejemplos contemporáneos para entender su singularidad.</p>`,
        `<h3>Impacto cultural</h3><p>El valor simbólico y social del tema se refleja en textos, rituales y representaciones artísticas. Exploramos cómo influyó en la vida colectiva y en la memoria cultural.</p>`,
        `<h3>Fuentes y lecturas recomendadas</h3><p>Referencias seleccionadas: trabajos académicos, artículos de divulgación y recursos digitales que permiten profundizar.</p>`,
        `<h3>Conclusión</h3><p>Se sintetizan hallazgos clave y se proponen líneas de investigación futuras y recomendaciones para visitantes y estudiosos.</p>`,
        `<div class="author-bio"><strong>Sobre el autor:</strong> ${author.name}, ${author.profesion} — ${author.ciudad}. ${author.quote}</div>`
      ]
    };
  } else {
    // generate a random article related to the clicked card's title if available
    const title = (triggeredElement && triggeredElement.querySelector('h3')) ? triggeredElement.querySelector('h3').innerText : 'Artículo Aleatorio';
    article = generatePersonalArticle(title);
  }

  // render modal - show full article without extra action buttons
  blogBody.innerHTML = `
    <article class="modal-detail">
      <div class="modal-header">
        <img src="${article.img || 'assets/images/baner.jpg'}" alt="${article.title}" class="modal-cover" loading="lazy"/>
        <div class="modal-head-info">
          <h2>${article.title}</h2>
          <p class="subtitle">${article.subtitle || ''}</p>
          <p class="meta">Por <strong>${article.author}</strong> — ${article.date}</p>
        </div>
      </div>
      <div class="modal-divider"></div>
      <div class="modal-intro">
        ${article.intro ? `<p>${article.intro}</p>` : ''}
      </div>
      <div class="modal-body-text">
        ${article.content.map(p => `<p>${p}</p>`).join('')}
      </div>
    </article>
  `;

  // open modal
  document.body.style.overflow = 'hidden';
  blogModal.setAttribute('aria-hidden','false');
  blogModal.classList.remove('closing');
  blogModal.classList.add('open','modal-overlay-enter');
  const content = blogModal.querySelector('.modal-content');
  content.scrollTop = 0;
  content.classList.add('modal-content-enter');

  // no extra action buttons — modal shows the complete article directly

  // cleanup enter classes
  content.addEventListener('animationend', function handler(){
    content.classList.remove('modal-content-enter');
    blogModal.classList.remove('modal-overlay-enter');
    content.removeEventListener('animationend', handler);
  });
}

function closeBlog(){
  const blogModal = document.getElementById('blogModal');
  if (!blogModal) return;
  document.body.style.overflow = '';
  blogModal.classList.add('closing');
  blogModal.classList.remove('open');
  blogModal.classList.add('overlay-leave');
  const content = blogModal.querySelector('.modal-content');
  content.classList.add('modal-content-leave');
  blogModal.addEventListener('animationend', e => {
    if (blogModal.classList.contains('closing')){
      blogModal.classList.remove('closing','overlay-leave');
      content.classList.remove('modal-content-leave');
      blogModal.setAttribute('aria-hidden','true');
      const blogBody = document.getElementById('blogModalBody');
      if (blogBody) blogBody.innerHTML = '';
    }
  }, {once:true});
}

// Small helper: generate a simple personal article using a name and some template
function generatePersonalArticle(topicTitle){
  const person = randomPerson();
  const title = `Una mirada personal: ${topicTitle} — ${person.name}`;
  const intro = `${person.name}, ${person.profesion} de ${person.ciudad}, comparte su experiencia explorando ${topicTitle}. A continuación un relato ampliado con contexto e ideas prácticas.`;
  const content = [
    `<h3>Un encuentro personal</h3><p>${person.name} cuenta cómo se interesó por ${topicTitle} y cuál fue su primera impresión: "${person.quote}".</p>`,
    `<h3>Contexto y aprendizaje</h3><p>Describe fuentes consultadas, lecturas clave y visitas que marcaron su comprensión. Menciona técnicas de conservación y pistas interpretativas que considera esenciales.</p>`,
    `<h3>Detalles técnicos y observaciones</h3><p>Ofrece observaciones sobre materiales, disposición espacial y elementos a los que prestar atención en una visita (ángulos de luz, inscripciones, estructuras adyacentes).</p>`,
    `<h3>Recomendaciones para visitantes</h3><p>Consejos prácticos: horarios menos concurridos, conservación del patrimonio y recursos adicionales para continuar la investigación.</p>`,
    `<h3>Reflexión final</h3><p>Reflexiona sobre por qué ${topicTitle} sigue siendo relevante hoy y cómo podemos balancear disfrute y conservación.</p>`,
    `<div class="author-bio"><strong>Sobre el autor:</strong> ${person.name}, ${person.profesion} — ${person.ciudad}.</div>`
  ];
  return {title, img: person.avatar, author: person.name, date: new Date().toLocaleDateString('es-ES'), intro, content};
}

function randomPerson(){
  const names = ["María Alvarez","Carlos Mendez","Lucía Ortega","Diego Fernández","Ana Ruiz","Javier Soto"];
  const profs = ["historiadora","arqueóloga","estudiosa del patrimonio","guía cultural","investigadora" ];
  const cities = ["Córdoba","Madrid","Sevilla","Valencia","Quito","Lima"];
  const quotes = [
    "Lo que me cambió fue ver la escala real, no salen en las fotos.",
    "Cada piedra cuenta una historia; solo hay que escucharla.",
    "La investigación abre puertas que la imaginación no alcanza.",
    "Conocer el contexto cultural hace que el sitio cobre vida."
  ];
  const idx = Math.floor(Math.random() * names.length);
  return {
    name: names[idx],
    profesion: profs[Math.floor(Math.random()*profs.length)],
    ciudad: cities[Math.floor(Math.random()*cities.length)],
    quote: quotes[Math.floor(Math.random()*quotes.length)],
    avatar: 'assets/images/baner.jpg'
  };
}
