document.documentElement.classList.add('js-enabled');

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

document.getElementById('year').textContent = new Date().getFullYear();

const careerRail = document.querySelector('.career-rail');
const careerCurrent = document.getElementById('career-current');
const careerFill = document.querySelector('.index-track-fill');

function updateCareerProgress() {
  if (!careerRail || !careerCurrent || !careerFill) return;
  const cards = [...careerRail.querySelectorAll('.career-card')];
  if (!cards.length) return;
  const target = careerRail.scrollTop + 28;
  let active = cards[0];
  cards.forEach((card) => {
    if (Math.abs(card.offsetTop - target) < Math.abs(active.offsetTop - target)) active = card;
  });
  careerCurrent.textContent = active.dataset.index;
  careerFill.style.width = `${((Number(active.dataset.index) / cards.length) * 100).toFixed(1)}%`;
}

careerRail?.addEventListener('scroll', updateCareerProgress, { passive: true });
updateCareerProgress();
