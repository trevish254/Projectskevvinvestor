const svgNS = 'http://www.w3.org/2000/svg';
const apartmentLayer = document.querySelector('.unit-layer');
const lightingOptions = document.querySelectorAll('.lighting-option');
const daySkyVideo = document.querySelector('.day-sky-video');
const nightSkyVideo = document.querySelector('.night-sky-video');
const skyPlaybackRates = new Map([
  [daySkyVideo, 0.65],
  [nightSkyVideo, 0.25],
]);
skyPlaybackRates.forEach((rate, video) => {
  video.defaultPlaybackRate = rate;
  video.playbackRate = rate;
  video.addEventListener('loadedmetadata', () => {
    video.playbackRate = rate;
  });
});
const dayImage = document.querySelector('.day-image');
const dayDetailImage = document.querySelector('.day-detail-image');
const nightImage = document.querySelector('.night-image');
const nightDetailImage = document.querySelector('.night-detail-image');
const trackingView = document.querySelector('.tracking-view');
const apartmentMap = document.querySelector('.apartment-map');
const unitCallout = document.querySelector('.unit-callout');
const unitConnector = document.querySelector('.unit-connector');
const apartmentEdgeLines = document.createElementNS(svgNS, 'path');
apartmentEdgeLines.setAttribute('class', 'apartment-edge-lines');
apartmentEdgeLines.setAttribute('aria-hidden', 'true');
apartmentMap.append(apartmentEdgeLines);

lightingOptions.forEach((option) => {
  option.addEventListener('click', () => {
    const showNight = option.dataset.view === 'night';
    daySkyVideo.classList.toggle('is-active', !showNight);
    nightSkyVideo.classList.toggle('is-active', showNight);
    if (showNight) {
      daySkyVideo.pause();
      nightSkyVideo.playbackRate = skyPlaybackRates.get(nightSkyVideo);
      nightSkyVideo.play().catch(() => {});
    } else {
      nightSkyVideo.pause();
      daySkyVideo.playbackRate = skyPlaybackRates.get(daySkyVideo);
      daySkyVideo.play().catch(() => {});
    }
    dayImage.classList.toggle('is-active', !showNight);
    dayDetailImage.classList.toggle('is-active', !showNight);
    nightImage.classList.toggle('is-active', showNight);
    nightDetailImage.classList.toggle('is-active', showNight);

    lightingOptions.forEach((button) => {
      const active = button === option;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  });
});

const initialView = new URLSearchParams(window.location.search).get('view');
if (initialView === 'night') document.querySelector('.lighting-option[data-view="night"]')?.click();

// Apartment-front edges at each floor line, measured against the aligned 1376 × 768
// day and night images. Each selectable area spans the complete facade for that floor.
const floorLines = [
  { y: 130, outer: 556 },
  { y: 152, outer: 556 },
  { y: 173, outer: 556 },
  { y: 192, outer: 556 },
  { y: 210, outer: 556 },
  { y: 227, outer: 556 },
  { y: 244, outer: 556 },
  { y: 261, outer: 556 },
  { y: 278, outer: 556 },
  { y: 295, outer: 556 },
  { y: 312, outer: 556 },
  { y: 328, outer: 556 },
  { y: 345, outer: 556 },
  { y: 362, outer: 556 },
  { y: 379, outer: 556 },
  { y: 396, outer: 556 },
  { y: 413, outer: 556 },
  { y: 430, outer: 556 },
  { y: 446, outer: 556 },
  { y: 463, outer: 556 },
  { y: 480, outer: 556 },
  { y: 497, outer: 556 },
  { y: 513, outer: 556 },
];

for (let row = 0; row < floorLines.length - 1; row += 1) {
  const top = floorLines[row];
  const bottom = floorLines[row + 1];
  const floor = floorLines.length - 1 - row;
  const points = `${top.outer},${top.y} ${1376 - top.outer},${top.y} ${1376 - bottom.outer},${bottom.y} ${bottom.outer},${bottom.y}`;

  const apartment = document.createElementNS(svgNS, 'polygon');
  apartment.setAttribute('points', points);
  apartment.setAttribute('class', 'unit');
  apartment.setAttribute('tabindex', '0');
  apartment.setAttribute('role', 'button');
  apartment.setAttribute('aria-label', `Full-floor residence, floor ${floor}`);
  apartment.dataset.apartment = `${floor}A`;
  apartment.dataset.floor = String(floor);
  apartmentLayer.append(apartment);
}

function residenceFor(unit) {
  const floor = Number(unit.dataset.floor);
  return {
    floor: String(floor),
    name: 'Residence',
    beds: 2,
    baths: 2,
    area: 135,
  };
}

function positionCallout(unit) {
  const box = unit.getBBox();
  const matrix = apartmentMap.getScreenCTM();
  if (!matrix) return;
  const point = apartmentMap.createSVGPoint();
  point.x = box.x + box.width / 2;
  point.y = box.y + box.height / 2;
  const screenPoint = point.matrixTransform(matrix);
  const viewRect = trackingView.getBoundingClientRect();
  const y = screenPoint.y - viewRect.top;
  const clampedTop = Math.max(70, Math.min(y, viewRect.height - 82));
  unitCallout.style.setProperty('--callout-y', `${clampedTop}px`);

  const edgePoint = apartmentMap.createSVGPoint();
  edgePoint.x = box.x + box.width;
  edgePoint.y = box.y + box.height / 2;
  const edgeScreenPoint = edgePoint.matrixTransform(matrix);
  const edgeX = edgeScreenPoint.x - viewRect.left;
  const edgeY = edgeScreenPoint.y - viewRect.top;
  const calloutLeft = unitCallout.getBoundingClientRect().left - viewRect.left;
  const connectorWidth = Math.max(0, calloutLeft - edgeX);
  unitConnector.style.left = `${edgeX}px`;
  unitConnector.style.top = `${edgeY}px`;
  unitConnector.style.width = `${connectorWidth}px`;
  unitConnector.hidden = connectorWidth < 2;
}

function selectApartment(unit) {
  const residence = residenceFor(unit);
  const id = unit.dataset.apartment;
  const displayName = residence.name;
  const bedsText = `${residence.beds} Bed${residence.beds > 1 ? 's' : ''} · ${residence.baths} Bath${residence.baths > 1 ? 's' : ''} · ${residence.area} m²`;

  apartmentLayer.querySelector('.is-selected')?.classList.remove('is-selected');
  unit.classList.add('is-selected');
  const [topLeft, topRight, bottomRight, bottomLeft] = unit.getAttribute('points')
    .trim()
    .split(/\s+/)
    .map((coordinate) => coordinate.split(',').map(Number));
  apartmentEdgeLines.setAttribute('d', `M ${topLeft.join(',')} L ${topRight.join(',')} M ${bottomLeft.join(',')} L ${bottomRight.join(',')}`);
  apartmentEdgeLines.classList.add('is-visible');
  unitCallout.hidden = false;
  unitCallout.querySelector('[data-callout-floor]').textContent = residence.floor;
  unitCallout.querySelector('[data-callout-name]').textContent = displayName;
  unitCallout.querySelector('[data-callout-specs]').textContent = bedsText;
  const view = nightImage.classList.contains('is-active') ? 'night' : 'day';
  const residenceUrl = `apartment.html?unit=${encodeURIComponent(id)}&view=${view}&layout=full-floor`;
  unitCallout.querySelector('.callout-link').href = residenceUrl;
  document.querySelector('[data-open-residence]').href = residenceUrl;
  positionCallout(unit);
}

apartmentLayer.addEventListener('pointerover', (event) => {
  const unit = event.target.closest('.unit');
  if (unit) selectApartment(unit);
});
apartmentLayer.addEventListener('focusin', (event) => {
  const unit = event.target.closest('.unit');
  if (unit) selectApartment(unit);
});
apartmentLayer.addEventListener('click', (event) => {
  const unit = event.target.closest('.unit');
  if (!unit) return;
  const view = nightImage.classList.contains('is-active') ? 'night' : 'day';
  window.location.href = `apartment.html?unit=${encodeURIComponent(unit.dataset.apartment)}&view=${view}&layout=full-floor`;
});
window.addEventListener('resize', () => {
  const selected = apartmentLayer.querySelector('.is-selected');
  if (selected) positionCallout(selected);
});

const initialApartment = apartmentLayer.querySelector('[data-apartment="20A"]');
if (initialApartment) selectApartment(initialApartment);

