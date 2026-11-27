
const careerRail = document.querySelector('.career-rail');
const careerCurrent = document.getElementById('career-current');
const careerFill = document.querySelector('.index-track-fill');

function updateCareerProgress() {
  if (!careerRail || !careerCurrent || !careerFill) return;
  const cards = [...careerRail.querySelectorAll('.career-card')];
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
