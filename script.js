// Pequeños detalles: año actual y aparición suave de las fichas de misión.
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'none'; io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.quest').forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(14px)'; el.style.transition = 'opacity .5s ease, transform .5s ease'; io.observe(el); });
