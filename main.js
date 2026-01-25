// Typing animation for hero subtitle
const words = [
  "AI Engineer",
  "Machine Learning Specialist",
  "Data Scientist",
  "Deep Learning Enthusiast",
  "Computer Vision Developer",
  "AI Systems Architect"
];
let i = 0;
let timer;

function typingEffect() {
  const typingElement = document.querySelector('.typing');
  let word = words[i].split("");
  let loopTyping = function() {
    if(word.length > 0) {
      typingElement.innerHTML += word.shift();
      timer = setTimeout(loopTyping, 150);
    } else {
      setTimeout(deletingEffect, 1500);
    }
  };
  loopTyping();
}

function deletingEffect() {
  const typingElement = document.querySelector('.typing');
  let word = words[i].split("");
  let loopDeleting = function() {
    if(word.length > 0) {
      word.pop();
      typingElement.innerHTML = word.join("");
      setTimeout(loopDeleting, 100);
    } else {
      i = (i + 1) % words.length;
      typingEffect();
    }
  };
  loopDeleting();
}

typingEffect();

// Reveal on scroll
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  for(let el of reveals) {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    const revealPoint = 150;

    if(revealTop < windowHeight - revealPoint) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  }
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Custom cursor
const cursor = document.querySelector('.cursor');

window.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// Back to top button
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if(window.scrollY > 400) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({top: 0, behavior: 'smooth'});
});
