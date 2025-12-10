// guides.js - genera la pantalla de guías e interacción del modal
document.addEventListener('DOMContentLoaded', ()=> {
  const container = document.getElementById('guidesContainer');
  const modal = document.getElementById('guideModal');
  const modalBody = document.getElementById('guideModalBody');
  const closeBtn = document.getElementById('closeGuideModal');

  if (!container) return;

  // Render simplified, large visual cards
  guias.forEach(g => {
    const el = document.createElement('article');
    el.className = 'guide-card simple';
    el.innerHTML = `
      <a class="guide-link" href="#" data-open="${g.slug}" aria-label="Abrir guía ${g.nombre}">
        <picture>
          <img src="${g.imagen}" alt="${g.nombre}" class="guide-img" loading="lazy" />
        </picture>
        <div class="guide-foreground">
          <h3>${g.nombre}</h3>
          <p class="muted small">${g.resumen}</p>
          <div class="guide-cta">
            <span class="btn primary">Iniciar Guía</span>
          </div>
        </div>
      </a>
    `;
    container.appendChild(el);
  });

  // Delegación: abrir modal
  container.addEventListener('click', e => {
    const openBtn = e.target.closest('[data-open]');
    if (openBtn) {
      const slug = openBtn.getAttribute('data-open');
      openGuide(slug);
    }
  });

  closeBtn?.addEventListener('click', ()=> closeGuide());
  modal?.addEventListener('click', (ev)=> {
    if (ev.target === modal) closeGuide();
  });

  function openGuide(slug){
    const g = guias.find(x=>x.slug===slug);
    if (!g) return;
    modal.setAttribute('aria-hidden','false');
    // Build horizontal 3-column layout for levels while keeping progress bar
    modalBody.innerHTML = `
      <h2>${g.nombre} — Guía de Estudio</h2>
      <p>${g.resumen}</p>
      <div class="guide-progress" aria-hidden="true"><span style="width:0%"></span></div>

      <div class="guide-levels-row">
        ${g.niveles.map((n, idx) => `
          <div class="guide-level" data-step="${idx}">
            <h3>${n.nivel}</h3>
            <p class="level-duration"><strong>Duración:</strong> ${n.duracion}</p>
            <p class="level-desc">${n.contenido}</p>
            <div class="guide-level-actions">
              <button class="btn primary start-step" data-step="${idx}" data-slug="${g.slug}">Comenzar</button>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="modal-footer-actions" style="margin-top:12px; display:flex; gap:10px; align-items:center;">
        <a class="btn ghost" href="${g.pdf}" target="_blank" rel="noopener noreferrer">Abrir / Descargar PDF</a>
      </div>
    `;
    // attach start handlers
    modalBody.querySelectorAll('.start-step').forEach(btn=>{
      btn.addEventListener('click', (ev)=>{
        const step = Number(ev.currentTarget.dataset.step);
        startStep(g.slug, step);
      });
    });
  }

  function closeGuide(){ modal.setAttribute('aria-hidden','true'); modalBody.innerHTML = ''; }

  function startStep(slug, step){
    const span = modalBody.querySelector('.guide-progress > span');
    // ejemplo simple de avance (dinámico según número de niveles)
    const g = guias.find(x=>x.slug===slug);
    const total = g?.niveles?.length || 3;
    let pct = (step+1) / total * 100;
    if (span) span.style.width = pct + '%';
    alert(`Iniciando nivel ${step+1} de la guía "${slug}". (Aquí se lanzaría la experiencia paso a paso)`);
  }
});
