// El contenido funciona sin JavaScript; esto solo añade detalles.

// 1. Los sellos se estampan una vez, al llegar a cada ficha.
if ('IntersectionObserver' in window) {
  const stamps = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('press');
      stamps.unobserve(entry.target);
    });
  }, { threshold: 1 });
  document.querySelectorAll('.stamp').forEach((el) => stamps.observe(el));

  // 2. Marca en el menú la sección que se está leyendo.
  const links = document.querySelectorAll('nav a');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = document.querySelector(`nav a[href="#${entry.target.id}"]`);
      if (entry.isIntersecting) {
        links.forEach((a) => a.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));
}

// 3. Botón para copiar el correo (solo aparece si el navegador lo permite).
const copy = document.querySelector('[data-copy]');
if (copy && navigator.clipboard) {
  const status = document.querySelector('.status');
  let timer;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      status.textContent = 'Correo copiado.';
    } catch {
      status.textContent = 'No se ha podido copiar. Selecciona la dirección y cópiala a mano.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 4000);
  });
}
