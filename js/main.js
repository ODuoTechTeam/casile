// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('active');
    iconMenu.style.display = isOpen ? 'none' : 'block';
    iconClose.style.display = isOpen ? 'block' : 'none';
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      iconMenu.style.display = 'block';
      iconClose.style.display = 'none';
    });
  });

  // Dynamic year in footer
  document.getElementById('year').textContent = new Date().getFullYear();
});

// Toggle specs
function toggleSpecs(btn, id) {
  const el = document.getElementById(id);
  const isOpen = el.classList.toggle('open');
  btn.textContent = isOpen
    ? 'Ocultar especificações ▲'
    : 'Ver especificações ▼';
}
