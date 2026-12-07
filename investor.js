const downloadPdfButton = document.querySelector('#investor-download-pdf');
downloadPdfButton?.addEventListener('click', async () => {
  if (downloadPdfButton.disabled) return;
  const originalLabel = downloadPdfButton.textContent;
  downloadPdfButton.disabled = true;
  downloadPdfButton.textContent = 'Preparing PDF…';

  const imagePromises = [...document.images].map((image) => {
    image.loading = 'eager';
    const decodeImage = () => image.decode?.().catch(() => undefined) || Promise.resolve();
    if (image.complete) return decodeImage();
    return new Promise((resolve) => {
      image.addEventListener('load', () => resolve(decodeImage()), { once: true });
      image.addEventListener('error', resolve, { once: true });
      window.setTimeout(resolve, 10000);
    });
  });

  await Promise.race([
    Promise.all([...imagePromises, document.fonts?.ready]),
    new Promise((resolve) => window.setTimeout(resolve, 12000))
  ]);
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  const restoreButton = () => {
    downloadPdfButton.disabled = false;
    downloadPdfButton.textContent = originalLabel;
  };
  window.addEventListener('afterprint', restoreButton, { once: true });
  window.print();
  window.setTimeout(restoreButton, 1500);
});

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

const founderSection = document.querySelector('.designer-about');
const founderOptions = [...document.querySelectorAll('[data-founder-select]')];

if (founderSection && founderOptions.length) {
  const founderTitle = founderSection.querySelector('[data-founder-title]');
  const founderParagraphs = [...founderSection.querySelectorAll('[data-founder-paragraph]')];
  const founderWebsite = founderSection.querySelector('[data-founder-website]');
  const founderProfiles = {
    trevor: {
      title: 'Trevor Murithi, Co-Founder and Technical Lead.',
      website: 'https://trevormurithi.framer.website',
      websiteLabel: "VISIT TREVOR'S WEBSITE",
      paragraphs: [
        'Trevor leads the technical side of Projectskevv, turning ideas into working digital experiences and AI-enabled systems. He helps shape the tools and technical foundations that support each project.',
        'His work connects creative intent with practical implementation, so the final experience is clear, usable, and ready to grow with the people who rely on it.'
      ]
    },
    kelvin: {
      title: 'Kelvin Mwenda, Co-Founder and Creative Director.',
      website: 'https://mwendakelvin.framer.website',
      websiteLabel: "VISIT KELVIN'S WEBSITE",
      paragraphs: [
        'Kelvin shapes the central idea and visual direction behind Projectskevv projects. He brings brand, story, and execution together across campaigns, commercial production, and digital experiences.',
        'From the first brief through the final frame, his focus is on making the work clear, considered, and connected to its purpose.'
      ]
    }
  };

  const selectFounder = (founder) => {
    const profile = founderProfiles[founder];
    if (!profile || !founderTitle) return;
    founderSection.dataset.founderActive = founder;
    founderTitle.textContent = profile.title;
    if (founderWebsite) {
      founderWebsite.href = profile.website;
      founderWebsite.firstChild.textContent = `${profile.websiteLabel} `;
    }
    founderParagraphs.forEach((paragraph, index) => {
      paragraph.textContent = profile.paragraphs[index] || '';
    });
    founderOptions.forEach((option) => {
      const active = option.dataset.founderSelect === founder;
      option.classList.toggle('is-active', active);
      option.setAttribute('aria-pressed', String(active));
    });
  };

  founderOptions.forEach((option) => {
    option.addEventListener('click', () => selectFounder(option.dataset.founderSelect));
  });
}
