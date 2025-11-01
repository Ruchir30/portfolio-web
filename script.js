// Typing animation for hero section
const titles = [
  'Data Analyst 📊',
  'Software Developer 💻',
  'Problem Solver 🚀'
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 120;
let pauseDelay = 1200;

function typeEffect() {
  const typingElement = document.getElementById('typingText');
  const currentTitle = titles[titleIndex];

  if (isDeleting) {
    typingElement.textContent = currentTitle.substring(0, charIndex - 1);
    charIndex--;
    typingDelay = 40;
  } else {
    typingElement.textContent = currentTitle.substring(0, charIndex + 1);
    charIndex++;
    typingDelay = 120;
  }

  if (!isDeleting && charIndex === currentTitle.length) {
    typingDelay = pauseDelay;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    typingDelay = 400;
  }

  setTimeout(typeEffect, typingDelay);
}

// Animate cards on appearance
function initCardAnimations() {
  const cards = document.querySelectorAll('.project-card, .cert-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.transition = 'opacity 0.6s cubic-bezier(.21,1.02,.32,1), transform 0.6s cubic-bezier(.22,1.3,.36,1)';
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -60px 0px'
  });

  cards.forEach(card => observer.observe(card));
}

// Smooth scrolling for navigation
function initSmoothScroll() {
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetSection.offsetTop - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Contact form UX handling
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;
      if (!name || !email || !subject || !message) {
        alert('Please fill in all fields.');
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      showConfetti();
      alert('Thank you for your message! I will get back to you soon.');
      contactForm.reset();
    });
  }
}

// Simple confetti effect for contact form
function showConfetti() {
  const confetti = document.createElement('div');
  confetti.className = 'confetti';
  confetti.innerHTML = '🎉';
  confetti.style.position = 'fixed';
  confetti.style.left = '50%';
  confetti.style.top = '30%';
  confetti.style.fontSize = '2.8rem';
  confetti.style.zIndex = '9999';
  confetti.style.animation = 'confetti-fall 1.7s cubic-bezier(.24,.92,.48,1.25)';
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 1600);
}

// Cards gentle pop on hover
function initCardHoverPop() {
  document.querySelectorAll('.project-card, .cert-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'scale(1.07) rotate(-2deg)';
      card.style.transition = 'transform 0.21s cubic-bezier(.22,1.2,.36,1)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = '';
    });
  });
}

// Confetti keyframes to add to CSS
const styleSheet = document.createElement('style');
styleSheet.innerHTML = `
@keyframes confetti-fall {
  0% { opacity: 0; transform: translateY(-80px) scale(0.6) rotateZ(0deg);}
  65% { opacity: 1; transform: translateY(40px) scale(1.2) rotateZ(25deg);}
  100% { opacity: 0; transform: translateY(120px) scale(0.9) rotateZ(0deg);}
}
`;
document.head.appendChild(styleSheet);

// Initialize functions when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  typeEffect();
  initSmoothScroll();
  initContactForm();
  initCardAnimations();
  initCardHoverPop();
});
