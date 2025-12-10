// map.js - inicializa Leaflet y coloca marcadores según datos
document.addEventListener('DOMContentLoaded', ()=> {
  if (!document.getElementById('map')) return;

  const map = L.map('map').setView([31, 30], 3);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  maravillas.forEach(m=>{
    if (!m.coords) return;
    const marker = L.marker(m.coords).addTo(map);
    marker.bindPopup(`
      <strong>${m.nombre}</strong><br>
      <p style="margin:6px 0 8px 0;color:#555">${m.descripcion}</p>
      <a class="btn ghost" href="maravilla.html?name=${m.slug}">Ver detalles</a>
      <a class="btn primary" href="guias.html#${m.slug}" style="margin-left:6px">Abrir guía</a>
    `);
  });
});
