// Copia el correo al pulsarlo. Sin JavaScript, el texto se puede seleccionar.
for (const boton of document.querySelectorAll('[data-copiar]')) {
  const aviso = boton.parentElement.querySelector('.aviso');
  let espera;

  const copiar = async (texto) => {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      // Navegadores que no permiten el portapapeles moderno
      const campo = document.createElement('textarea');
      campo.value = texto;
      campo.readOnly = true;
      campo.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.append(campo);
      campo.select();
      let hecho = false;
      try { hecho = document.execCommand('copy'); } catch {}
      campo.remove();
      boton.focus();
      return hecho;
    }
  };

  boton.addEventListener('click', async () => {
    const hecho = await copiar(boton.dataset.copiar);
    boton.classList.toggle('copiado', hecho);
    aviso.textContent = hecho ? 'Copiado' : 'No se ha podido copiar';
    clearTimeout(espera);
    espera = setTimeout(() => {
      boton.classList.remove('copiado');
      aviso.textContent = '';
    }, 2000);
  });
}
