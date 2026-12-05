const advantageSteps = [...document.querySelectorAll('.advantage-step[data-advantage]')];
const advantageScenes = [...document.querySelectorAll('.advantage-scene[data-scene]')];
const advantageLabel = document.querySelector('#advantage-visual-label');

const sceneLabels = {
  compute: 'PRIVATE COMPUTE / 01',
  arbitrage: 'CURRENCY ARBITRAGE / 02',
  margin: 'OPERATING LEVERAGE / 03',
};

function activateAdvantage(key) {
  advantageSteps.forEach((step) => {
    const active = step.dataset.advantage === key;
    step.classList.toggle('is-active', active);
    step.setAttribute('aria-current', active ? 'step' : 'false');
  });

  advantageScenes.forEach((scene) => {
    const active = scene.dataset.scene === key;
    scene.classList.toggle('is-active', active);
    scene.setAttribute('aria-hidden', String(!active));
  });

  if (advantageLabel && sceneLabels[key]) advantageLabel.textContent = sceneLabels[key];
}

if (advantageSteps.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    const mostVisible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (mostVisible) activateAdvantage(mostVisible.target.dataset.advantage);
  }, { rootMargin: '-28% 0px -28% 0px', threshold: [0, 0.15, 0.35, 0.6] });

  advantageSteps.forEach((step) => observer.observe(step));
}

const designerGallery = document.querySelector('.designer-gallery');

if (designerGallery) {
  const galleryItems = [...designerGallery.querySelectorAll('.designer-gallery-item')];
  const layoutButtons = [...designerGallery.querySelectorAll('[data-gallery-layout]')];
  let selectedGalleryItem = -1;

  layoutButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const layout = button.dataset.galleryLayout;
      designerGallery.dataset.layout = layout;
      layoutButtons.forEach((control) => {
        const active = control === button;
        control.classList.toggle('is-active', active);
        control.setAttribute('aria-pressed', String(active));
      });
    });
  });

  designerGallery.querySelectorAll('[data-gallery-step]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedGalleryItem = (selectedGalleryItem + Number(button.dataset.galleryStep) + galleryItems.length) % galleryItems.length;
      galleryItems.forEach((item, index) => item.classList.toggle('is-selected', index === selectedGalleryItem));
    });
  });
}
