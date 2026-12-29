// Cierra el menú de proyectos al elegir uno, al pulsar fuera o con Escape.
const cerrar = (menos) => document.querySelectorAll('.menu[open]').forEach(m => { if (m !== menos) m.open = false; });

document.addEventListener('click', (e) => {
  const menu = e.target.closest('.menu');
  cerrar(e.target.closest('.menu a') ? null : menu);
});
document.addEventListener('keydown', (e) => {
  const abierto = document.querySelector('.menu[open]');
  if (e.key !== 'Escape' || !abierto) return;
  abierto.open = false;
  abierto.querySelector('summary').focus();
});
