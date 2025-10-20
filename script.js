const navLinks = document.querySelector('.nav-links');
const mobileMenuButton = document.querySelector('.mobile-menu');
const scrollTopButton = document.querySelector('.scroll-top');
const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (mobileMenuButton && navLinks) {
  mobileMenuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileMenuButton.classList.toggle('active', isOpen);
    mobileMenuButton.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileMenuButton.classList.remove('active');
      mobileMenuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const toggleScrollTop = () => {
  if (!scrollTopButton) return;
  if (window.scrollY > 400) {
    scrollTopButton.classList.add('show');
  } else {
    scrollTopButton.classList.remove('show');
  }
};

window.addEventListener('scroll', toggleScrollTop);

toggleScrollTop();

if (scrollTopButton) {
  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
