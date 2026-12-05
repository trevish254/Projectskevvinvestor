const fullscreenButton = document.querySelector('.fullscreen-button');
const detailView = document.querySelector('.detail-view');
const detailTitle = document.querySelector('#service-detail-title');
const detailVisual = document.querySelector('#service-detail-visual');
const detailMetadata = document.querySelector('#service-detail-metadata');
const detailDescription = document.querySelector('#service-detail-description');
const detailCapabilities = document.querySelector('#service-detail-capabilities');
const featuredVideo = document.querySelector('#featured-project-video');
const featuredVideoAudio = document.querySelector('#featured-video-audio');
const featuredAudioTrack = document.querySelector('#featured-project-audio');
const whoMotionVideo = document.querySelector('#who-motion-video');
const whoMotionAudio = document.querySelector('#who-motion-audio');
const serviceCards = [...document.querySelectorAll('[data-service]')];
const services = [
  {
    id: 'ai-commercial',
    title: 'AI commercial production',
    mediaAlt: 'Warm, directional portrait used as a visual study for an AI-led commercial',
    metadata: [['Production', 'Directed and hybrid AI'], ['Scope', 'Multi-location commercials'], ['Finish', 'Compositing, AI post, 8K-to-4K']],
    paragraphs: [
      'We build commercials around a clear visual idea, then direct each frame to carry it through.',
      'AI-led worlds can stretch across locations. Hybrid production brings a real product into those worlds through compositing and careful post.'
    ],
    capabilities: [
      ['01 / Direction', 'Start with the idea', [
        'Every commercial begins with a central idea: what the audience should notice, understand, and remember. We work from that point to define the tone and visual direction before the images are made.',
        'Framing, pacing, color, and atmosphere are considered as one language. That gives each shot a clear role and helps the finished film feel like a deliberate story rather than a collection of striking moments.'
      ]],
      ['02 / Worldbuilding', 'Make every location belong', [
        'A film can move through several places and still feel as if it belongs to one world. We develop a consistent visual logic for the environments, from their palette and light to the textures and details that appear in each scene.',
        'Transitions are planned alongside the locations themselves, so changes in setting build the story and preserve its point of view. This makes multi-location work feel connected from the opening frame to the last.'
      ]],
      ['03 / Product integration', 'Keep the real product real', [
        'When a commercial needs to show a real product inside an imagined environment, the product remains the visual reference. Its proportions, surface, and defining details guide the way the surrounding world is created.',
        'We composite the product into the scene and refine perspective, scale, light, shadow, and movement so it sits naturally in the frame. The result lets the setting become extraordinary while keeping the product recognizable.'
      ]],
      ['04 / Finish', 'Bring every frame together', [
        'Generated footage is reviewed and refined shot by shot. Compositing and AI post help resolve edges, transitions, and visual details, while the overall grade keeps scenes feeling like part of the same film.',
        'We plan the finishing workflow around the final use, including an 8K-to-4K path when the project calls for it. Each sequence is prepared as a considered piece of the larger commercial.'
      ]]
    ]
  },
  {
    id: 'commercial-production',
    title: 'Commercial production',
    mediaAlt: 'Editorial fashion image for a commercial production service',
    metadata: [['Production', 'Commercial photography and video'], ['Setting', 'Studio and location'], ['Team', 'Models, talent, and production crew']],
    paragraphs: [
      'From the first production plan to the final edit, we make commercial images with a coherent point of view.',
      'Studio or on location, we bring the right people, wardrobe, and environment together around the idea.'
    ],
    capabilities: [
      ['01 / Capture', 'Still and moving image', [
        'Commercial photography and videography give a campaign its visual evidence: the product in use, the character of a place, or the quality of a human moment. We define what each frame needs to communicate before choosing how to capture it.',
        'Stills and motion can be developed as one visual family, with a shared approach to light, composition, and color. This makes it easier for a campaign to move between formats while keeping a recognizable character.'
      ]],
      ['02 / Production', 'The right setting for the idea', [
        'Some ideas need the control of a studio; others become more convincing in a real location. We consider the brief, the image, and the practical needs of the shoot to decide which setting will serve the work best.',
        'Production planning connects that choice to the schedule, crew, equipment, and sequence of the day. A clear plan gives the team room to focus on the frame while keeping the shoot organized.'
      ]],
      ['03 / Cast & craft', 'Build the frame with care', [
        'People and environments shape how a commercial feels. We support casting for models and talent, then consider wardrobe and the setting together so the people in the frame feel at home in the visual world.',
        'Custom wardrobe and environment design bring specificity to the work. Each choice is made in relation to the idea, helping the image feel composed without losing its sense of life.'
      ]],
      ['04 / Finish', 'Shape the final material', [
        'Editing gives captured material its rhythm and emphasis. We shape stills and sequences into a clear progression, keeping the original direction present through selection, pacing, and final treatment.',
        'Graphic design and art direction bring the surrounding campaign materials into the same visual language. Together, the finished pieces feel connected across the places they are seen.'
      ]]
    ]
  },
  {
    id: 'brand-digital',
    title: 'Brand & digital',
    mediaAlt: 'Colorful moving image representing brand and digital systems',
    metadata: [['Focus', 'Brand identity and campaign creative'], ['Sectors', 'Real estate, hospitality, retail'], ['Touchpoints', 'Digital products and point-of-sale']],
    paragraphs: [
      'We make brand identity and campaign work that moves with intention across every surface.',
      'From sales creative for real estate, hospitality, and retail to digital products and point-of-sale, every touchpoint belongs to the same visual world.'
    ],
    capabilities: [
      ['01 / Identity', 'Give the brand a point of view', [
        'A brand identity starts with what makes the organization or offer distinct. We use that perspective to shape a creative direction, then build a visual language that gives it a recognizable presence.',
        'The system can include imagery, typography, color, and graphic elements, all considered in relation to one another. Its purpose is to help the brand stay coherent while giving each expression room to feel alive.'
      ]],
      ['02 / Campaigns', 'Turn the idea into a campaign', [
        'Campaign work connects a clear message to the people it needs to reach. We shape the visual approach and creative assets around the audience, the offer, and the feeling the campaign should leave behind.',
        'Advertising and sales-led creative can then move across formats while retaining a common point of view. The work is designed to make the proposition easier to notice, understand, and act on.'
      ]],
      ['03 / Sectors', 'Design for the place and its people', [
        'Real estate, hospitality, and retail each ask people to imagine an experience: a place to live, a place to stay, or a place to discover something. We begin with the character of that offer and the audience it is meant to reach.',
        'Imagery and language are developed to express that character with clarity. The result helps each property, destination, or retail experience feel specific rather than interchangeable.'
      ]],
      ['04 / Touchpoints', 'Carry the system into use', [
        'Digital products and point-of-sale materials bring a brand into the moments where people browse, compare, choose, and interact. We carry the established identity into those spaces without treating them as afterthoughts.',
        'The experience, visual hierarchy, and content are considered together so the touchpoint feels clear to use and unmistakably part of the wider brand world.'
      ]]
    ]
  },
  {
    id: 'investor-systems',
    title: 'Investor worlds & AI systems',
    mediaAlt: 'Connected system linking brand, content, digital, and AI',
    metadata: [['Audience', 'Investors and stakeholders'], ['Format', 'Presentation worlds and connected systems'], ['Build', 'Brand, digital, and AI automation']],
    paragraphs: [
      'We make complex ideas legible, memorable, and ready to meet the room, creating investor-facing worlds where brand, story, and information work as one.',
      'Then we shape the systems beneath them, connecting digital touchpoints with AI-powered automation designed to make the experience more reliable and easier to grow.'
    ],
    capabilities: [
      ['01 / Investor world', 'Make the opportunity clear', [
        'An investor presentation has to make a complex proposition understandable without flattening what makes it different. We organize the story around the essential idea, the opportunity, and the evidence that helps people follow it.',
        'The visual world gives that story a memorable form. Image, typography, pacing, and information are composed to help investors and stakeholders move through the opportunity with clarity and confidence.'
      ]],
      ['02 / Connected systems', 'Make every part work together', [
        'A strong presentation can become the starting point for a wider system. We connect its brand language and content to the digital touchpoints that carry the same story beyond the room.',
        'Shared visual and structural principles make the parts feel related, even when they serve different purposes. The result is a system that can communicate consistently as the project develops.'
      ]],
      ['03 / AI automation', 'Make repeatable work more useful', [
        'We look for recurring tasks and handoffs where AI automation could make work clearer or more consistent. The aim is to connect useful tools to a real workflow, rather than adding automation for its own sake.',
        'Each workflow is shaped around the people who use it, the information it handles, and the decisions it should support. This creates a more dependable process while leaving the important judgment with the team.'
      ]],
      ['04 / Scale', 'Build for what comes next', [
        'Systems need to stay understandable as more content, channels, and collaborators are added. We create reusable structures and clear visual rules so new parts can join the experience without losing its character.',
        'That foundation is designed to grow with the project. It helps keep the presentation, brand, and connected workflows coherent as the idea moves from its first telling into its next stage.'
      ]]
    ]
  }
];
let lastServiceTrigger = null;

function syncVideoAudioButton(video, button, audioTrack = null) {
  if (!video || !button) return;
  const soundOn = audioTrack ? !audioTrack.muted && !audioTrack.paused : !video.muted;
  button.setAttribute('aria-pressed', String(soundOn));
  button.setAttribute('aria-label', soundOn ? 'Turn sound off' : 'Turn sound on');
  button.querySelector('span').textContent = soundOn ? 'Sound on' : 'Sound off';
}

function bindVideoAudio(video, button, audioTrack = null) {
  if (!video || !button) return;
  video.muted = true;
  video.defaultMuted = true;
  if (audioTrack) {
    audioTrack.muted = true;
    audioTrack.loop = true;
  }
  syncVideoAudioButton(video, button, audioTrack);
  button.addEventListener('click', async () => {
    if (audioTrack) {
      if (audioTrack.muted || audioTrack.paused) {
        audioTrack.muted = false;
        const playAudio = async () => {
          try {
            audioTrack.currentTime = video.currentTime;
            await audioTrack.play();
          } catch {
            audioTrack.pause();
            audioTrack.muted = true;
            syncVideoAudioButton(video, button, audioTrack);
          }
        };
        if (audioTrack.readyState >= 1) await playAudio();
        else {
          audioTrack.addEventListener('loadedmetadata', playAudio, { once: true });
          audioTrack.load();
        }
      } else {
        audioTrack.pause();
        audioTrack.muted = true;
      }
      syncVideoAudioButton(video, button, audioTrack);
      return;
    }
    video.muted = !video.muted;
    syncVideoAudioButton(video, button);
    if (!video.muted) {
      try { await video.play(); }
      catch { video.muted = true; syncVideoAudioButton(video, button); }
    }
  });
  if (audioTrack) {
    const syncPosition = () => {
      if (audioTrack.paused || audioTrack.muted || audioTrack.readyState < 1) return;
      if (video.currentTime < .5 && audioTrack.currentTime > 1) audioTrack.currentTime = 0;
      else if (Math.abs(audioTrack.currentTime - video.currentTime) > .6) audioTrack.currentTime = video.currentTime;
    };
    video.addEventListener('timeupdate', syncPosition);
    video.addEventListener('seeked', syncPosition);
    audioTrack.addEventListener('play', () => syncVideoAudioButton(video, button, audioTrack));
    audioTrack.addEventListener('volumechange', () => syncVideoAudioButton(video, button, audioTrack));
    audioTrack.addEventListener('pause', () => syncVideoAudioButton(video, button, audioTrack));
  } else {
    video.addEventListener('volumechange', () => syncVideoAudioButton(video, button));
  }
}

bindVideoAudio(featuredVideo, featuredVideoAudio, featuredAudioTrack);
bindVideoAudio(whoMotionVideo, whoMotionAudio);

function setServiceDetail(visible) {
  document.body.classList.toggle('detail-open', visible);
  detailView?.setAttribute('aria-hidden', String(!visible));
  if (visible) detailView?.removeAttribute('hidden');
  else {
    detailView?.setAttribute('hidden', '');
    if (lastServiceTrigger?.isConnected) lastServiceTrigger.focus();
  }
}

function renderService(id) {
  const service = services.find((item) => item.id === id);
  if (!service || !detailView) return false;
  detailTitle.textContent = service.title;
  document.title = `${service.title} | Projectskevv`;

  const card = serviceCards.find((item) => item.dataset.service === id);
  const media = card?.querySelector('.service-frame img, .service-frame video, .service-frame svg');
  detailVisual.replaceChildren();
  if (media) {
    const detailMedia = media.cloneNode(true);
    if (detailMedia instanceof HTMLImageElement) detailMedia.loading = 'eager';
    if (detailMedia instanceof HTMLVideoElement) {
      detailMedia.autoplay = true;
      detailMedia.loop = true;
      detailMedia.muted = true;
      detailMedia.playsInline = true;
    }
    detailMedia.setAttribute('aria-label', service.mediaAlt);
    detailVisual.append(detailMedia);
  }

  detailMetadata.replaceChildren();
  service.metadata.forEach(([label, value]) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    detailMetadata.append(row);
  });

  detailDescription.replaceChildren(...service.paragraphs.map((copy) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = copy;
    return paragraph;
  }));

  detailCapabilities.replaceChildren(...service.capabilities.map(([label, title, description]) => {
    const row = document.createElement('div');
    const index = document.createElement('span');
    const heading = document.createElement('h3');
    const copy = document.createElement('div');
    copy.className = 'capability-copy';
    index.textContent = label;
    heading.textContent = title;
    description.forEach((paragraphText) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = paragraphText;
      copy.append(paragraph);
    });
    row.append(index, heading, copy);
    return row;
  }));

  const index = services.indexOf(service);
  const previous = services[(index + services.length - 1) % services.length];
  const next = services[(index + 1) % services.length];
  const previousLink = detailView.querySelector('[data-service-previous]');
  const nextLink = detailView.querySelector('[data-service-next]');
  previousLink.querySelector('strong').textContent = previous.title;
  nextLink.querySelector('strong').textContent = next.title;
  previousLink.dataset.serviceTarget = previous.id;
  nextLink.dataset.serviceTarget = next.id;
  setServiceDetail(true);
  detailView.querySelector('.detail-right')?.scrollTo(0, 0);
  window.scrollTo(0, 0);
  return true;
}

function openService(id, trigger = null, replace = false) {
  if (!renderService(id)) return;
  if (trigger) lastServiceTrigger = trigger;
  const route = `#/services/${id}`;
  if (replace) window.history.replaceState({ serviceDetail: id }, '', route);
  else window.history.pushState({ serviceDetail: id }, '', route);
}

function closeService() {
  if (window.history.state?.serviceDetail) {
    window.history.back();
    return;
  }
  window.history.replaceState({}, '', '#services');
  document.title = 'Projectskevv - Investor Presentation';
  setServiceDetail(false);
}

function serviceFromHash() {
  const match = window.location.hash.match(/^#\/services\/([a-z0-9-]+)$/i);
  return match?.[1] || null;
}

serviceCards.forEach((card) => {
  card.addEventListener('click', () => openService(card.dataset.service, card));
  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    openService(card.dataset.service, card);
  });
});

document.querySelectorAll('.collection-back, .detail-brand').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    closeService();
  });
});

detailView?.addEventListener('click', (event) => {
  const link = event.target.closest('[data-service-previous], [data-service-next]');
  if (!link) return;
  event.preventDefault();
  openService(link.dataset.serviceTarget, null, true);
});

window.addEventListener('popstate', () => {
  const route = serviceFromHash();
  if (route) renderService(route);
  else {
    document.title = 'Projectskevv - Investor Presentation';
    setServiceDetail(false);
  }
});

const initialService = serviceFromHash();
if (initialService) renderService(initialService);

fullscreenButton?.addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
      fullscreenButton.setAttribute('aria-label', 'Exit full screen');
      fullscreenButton.setAttribute('title', 'Exit full screen');
    } else {
      await document.exitFullscreen();
    }
  } catch {
    // Fullscreen is unavailable in some embedded previews; the page remains usable.
  }
});

document.addEventListener('fullscreenchange', () => {
  const isFullscreen = Boolean(document.fullscreenElement);
  fullscreenButton?.setAttribute('aria-label', isFullscreen ? 'Exit full screen' : 'Toggle full screen');
  fullscreenButton?.setAttribute('title', isFullscreen ? 'Exit full screen' : 'Toggle full screen');
});

const navLinks = [...document.querySelectorAll('.nav-link')];
if (window.location.pathname.toLowerCase().endsWith('/about.html') && window.location.hash === '#contact') {
  navLinks.find((link) => link.getAttribute('href') === '#contact')?.classList.add('active');
  navLinks.find((link) => link.getAttribute('href') === '#about')?.classList.remove('active');
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

document.querySelector('.contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const subject = `[${formData.get('subject')}] Message from ${formData.get('name')}`;
  const body = `From: ${formData.get('name')} (${formData.get('email')})\n\n${formData.get('message')}`;
  const status = form.querySelector('.form-status');

  if (status) status.textContent = 'Opening your email app with the message ready to send.';
  window.location.href = `mailto:semanticground@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const artworkDialog = document.querySelector('.artwork-dialog');
const dialogImage = artworkDialog?.querySelector('img');
const dialogCaption = artworkDialog?.querySelector('p');

document.querySelectorAll('.archive-item').forEach((item) => {
  item.addEventListener('click', () => {
    const image = item.querySelector('img');
    if (!artworkDialog || !dialogImage || !image) return;

    dialogImage.src = image.currentSrc || image.src;
    dialogImage.alt = image.alt;
    if (dialogCaption) dialogCaption.textContent = item.dataset.title || image.alt;
    artworkDialog.showModal();
  });
});

artworkDialog?.querySelector('.dialog-close')?.addEventListener('click', () => artworkDialog.close());
artworkDialog?.addEventListener('click', (event) => {
  if (event.target === artworkDialog) artworkDialog.close();
});
