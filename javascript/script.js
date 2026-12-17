const menuButton = document.querySelector('.menu-hamburguer');
const menu = document.querySelector('.nav-links');

if (menuButton && menu) {
  const closeMenu = () => {
    menu.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 968) {
      closeMenu();
    }
  });
}

// Menu ganha fundo mais forte ao rolar a página
const nav = document.querySelector('.nav');
if (nav) {
  const updateNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
}

// Animação de entrada ao rolar (sem JavaScript, tudo aparece normalmente)
const revealTargets = document.querySelectorAll(
  '.section-title, .about-image, .about-text, .service-featured, .service-card, ' +
  '.island-content, .gallery-item, .contact-info, .contact-map, .footer-top > *'
);

if ('IntersectionObserver' in window && revealTargets.length) {
  document.documentElement.classList.add('js');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach((el, index) => {
    el.classList.add('reveal');
    if (el.classList.contains('gallery-item')) {
      el.style.transitionDelay = `${(index % 4) * 80}ms`;
    }
    observer.observe(el);
  });
}
