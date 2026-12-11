const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.textContent = opened ? '✕' : '☰';
  });
}

const titleMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const titleTimers = [];

document.querySelectorAll('h1').forEach((title) => {
  const accessibleTitle = title.textContent.replace(/\s+/g, ' ').trim();
  title.classList.add('cinema-title');
  title.setAttribute('aria-label', accessibleTitle);
  const textWalker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);
  let textNodeIndex = 0;

  function animateText(node) {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment();
        let text = child.textContent.replace(/\s+/g, ' ');
        if (textNodeIndex === 0) text = text.trimStart();
        if (textNodeIndex === textNodes.length - 1) text = text.trimEnd();
        textNodeIndex += 1;
        let word = document.createElement('span');
        word.className = 'title-word';
        function appendWord() {
          if (!word.childNodes.length) return;
          fragment.append(word);
          word = document.createElement('span');
          word.className = 'title-word';
        }
        Array.from(text).forEach((character) => {
          if (character === ' ') {
            appendWord();
            fragment.append(document.createTextNode(' '));
            return;
          }
          const letter = document.createElement('span');
          letter.className = 'title-char';
          letter.setAttribute('aria-hidden', 'true');
          letter.textContent = character;
          word.append(letter);
        });
        appendWord();
        child.replaceWith(fragment);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
        animateText(child);
      }
    });
  }
  animateText(title);

  const letters = Array.from(title.querySelectorAll('.title-char'));
  if (titleMotion.matches) {
    letters.forEach((letter) => letter.classList.add('is-visible'));
    title.classList.add('typing-complete');
    return;
  }

  let nextLetter = 0;
  function typeNextLetter() {
    if (nextLetter >= letters.length) {
      title.classList.add('typing-complete');
      return;
    }
    letters[nextLetter].classList.add('is-visible');
    nextLetter += 1;
    titleTimers.push(window.setTimeout(typeNextLetter, 48));
  }
  typeNextLetter();
});

titleMotion.addEventListener?.('change', (event) => {
  if (!event.matches) return;
  titleTimers.forEach((timer) => window.clearTimeout(timer));
  document.querySelectorAll('.cinema-title').forEach((title) => {
    title.querySelectorAll('.title-char').forEach((letter) => letter.classList.add('is-visible'));
    title.classList.add('typing-complete');
  });
});

// Fond d'étoiles animé, partagé par toutes les pages du portfolio.
const starfield = document.createElement('canvas');
starfield.className = 'starfield';
starfield.setAttribute('aria-hidden', 'true');
document.body.prepend(starfield);

const context = starfield.getContext('2d');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let stars = [];
let width = 0;
let height = 0;
let animationFrame;

function resizeStarfield() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  starfield.width = Math.round(width * pixelRatio);
  starfield.height = Math.round(height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const count = Math.min(100, Math.max(32, Math.round((width * height) / 12000)));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    radius: Math.random() * 1.4 + 0.6,
  }));
  drawStarfield(false);
}

function drawStarfield(animate = true) {
  context.clearRect(0, 0, width, height);

  stars.forEach((star) => {
    if (animate) {
      star.x += star.vx;
      star.y += star.vy;
      if (star.x < 0 || star.x > width) star.vx *= -1;
      if (star.y < 0 || star.y > height) star.vy *= -1;
    }

    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fillStyle = 'rgba(157, 218, 255, 0.7)';
    context.fill();
  });

  for (let i = 0; i < stars.length; i += 1) {
    for (let j = i + 1; j < stars.length; j += 1) {
      const dx = stars[i].x - stars[j].x;
      const dy = stars[i].y - stars[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 135) {
        context.beginPath();
        context.moveTo(stars[i].x, stars[i].y);
        context.lineTo(stars[j].x, stars[j].y);
        context.strokeStyle = `rgba(83, 169, 220, ${(1 - distance / 135) * 0.22})`;
        context.lineWidth = 1;
        context.stroke();
      }
    }
  }

  if (animate && !prefersReducedMotion.matches) {
    animationFrame = window.requestAnimationFrame(() => drawStarfield());
  }
}

window.addEventListener('resize', resizeStarfield);
prefersReducedMotion.addEventListener?.('change', () => {
  window.cancelAnimationFrame(animationFrame);
  drawStarfield(!prefersReducedMotion.matches);
});
resizeStarfield();
if (!prefersReducedMotion.matches) drawStarfield();
