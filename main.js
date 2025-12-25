// Custom cursor
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// Typing effect text array and index
const typingText = ['Python Developer', 'AI/ML Engineer', 'Data Scientist', 'Innovator'];
let currentIndex = 0;
let charIndex = 0;
const typingElement = document.querySelector('.typing');
let deleting = false;

function type() {
  if (!typingElement) return;

  const currentText = typingText[currentIndex];
  if (!deleting) {
    typingElement.textContent = currentText.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentText.length) {
      deleting = true;
      setTimeout(type, 1500); // Pause before deleting
    } else {
      setTimeout(type, 150);
    }
  } else {
    typingElement.textContent = currentText.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      currentIndex = (currentIndex + 1) % typingText.length;
      setTimeout(type, 500);
    } else {
      setTimeout(type, 100);
    }
  }
}

type();

// Scroll to section smoothly when button clicked
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// Scroll reveal animation
function reveal() {
  const reveals = document.querySelectorAll('.reveal');
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const revealTop = reveals[i].getBoundingClientRect().top;
    const revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {
      reveals[i].classList.add('active');
    } else {
      reveals[i].classList.remove('active');
    }
  }
}

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);
