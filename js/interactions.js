// interactions.js - parallax simple, theme by hour, accessible modal helpers
document.addEventListener('DOMContentLoaded', ()=>{
  // Theme by hour (dia/noche simple)
  const hour = new Date().getHours();
  if (hour >= 19 || hour <= 6) {
    document.documentElement.style.background = '#efece7';
    // podrías añadir clase .dark para estilos si quieres
  }

  // Parallax hero simple
  const hero = document.getElementById('hero');
  if (hero){
    window.addEventListener('scroll', ()=>{
      const y = window.scrollY;
      hero.style.backgroundPosition = `center ${Math.max(0, -y/10)}px`;
    });
  }

  // Mobile nav toggle
  const navToggles = document.querySelectorAll('.nav-toggle');
  navToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const header = btn.closest('.navbar');
      const open = header.classList.toggle('nav-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  // Close mobile nav when clicking a nav link
  document.addEventListener('click', (e)=>{
    const a = e.target.closest && e.target.closest('.nav-list a');
    if (a) {
      // find navbar ancestor
      const header = document.querySelector('.navbar.nav-open');
      if (header) {
        header.classList.remove('nav-open');
        const btn = header.querySelector('.nav-toggle');
        if (btn) btn.setAttribute('aria-expanded','false');
      }
    }
  });

  // Keyboard close modal (Esc)
  document.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape'){
      document.querySelectorAll('.modal[aria-hidden="false"]').forEach(m=>{
        m.setAttribute('aria-hidden','true');
      });
    }
  });
});
