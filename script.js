// Initialize AOS animations
AOS.init({
  duration: 800,
  easing: 'ease-in-out',
  once: true,
  offset: 100
});

// Scroll to top button
const scrollTopBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('active');
  } else {
    scrollTopBtn.classList.remove('active');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('hidden');
  navMenu.classList.toggle('flex');
  navMenu.classList.toggle('flex-col');
});

// Close menu when clicking nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 768) {
      hamburger.classList.remove('open');
      navMenu.classList.add('hidden');
      navMenu.classList.remove('flex');
      navMenu.classList.remove('flex-col');
    }
  });
});

// Form submission
const contactForm = document.getElementById('contact-form');
const formSpinner = document.getElementById('form-spinner');
const successMessage = document.getElementById('success-message');
const resetFormBtn = document.getElementById('reset-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  contactForm.style.display = 'none';
  formSpinner.style.display = 'block';

  setTimeout(() => {
    formSpinner.style.display = 'none';
    successMessage.style.display = 'block';
  }, 1500);
});

resetFormBtn.addEventListener('click', () => {
  successMessage.style.display = 'none';
  contactForm.reset();
  contactForm.style.display = 'block';
});

// Dynamic particles
function createParticles(container, count) {
  for (let i = 0; i < count; i++) {
    const size = Math.random() * 8 + 4;
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const isBlue = Math.random() > 0.5;
    const color = isBlue ? 'var(--neon-blue)' : 'var(--neon-purple)';

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.background = color;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${Math.random() * 20 + 15}s`;
    particle.style.animationDelay = `${Math.random() * 10}s`;

    container.appendChild(particle);
  }
}

document.querySelectorAll('.particles').forEach(container => {
  createParticles(container, 6);
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});
