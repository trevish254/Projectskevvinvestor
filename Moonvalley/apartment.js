const query = new URLSearchParams(window.location.search);
const requestedUnit = query.get('unit') || '20A';
const fullFloor = query.get('layout') === 'full-floor';
const unitMatch = requestedUnit.match(/^([1-9]\d?)([AB])$/);
const penthouseMatch = requestedUnit.match(/^C([1-4])$/);

const residence = penthouseMatch
  ? {
      id: requestedUnit,
      floor: 'CROWN',
      name: `Penthouse ${penthouseMatch[1]}`,
      beds: 4,
      baths: 4,
      area: 315 + (Number(penthouseMatch[1]) - 1) * 18,
      plan: 'P',
    }
  : {
      id: unitMatch ? requestedUnit : '20A',
      floor: unitMatch ? Number(unitMatch[1]) : 20,
      name: fullFloor ? 'Residence' : `Residence ${unitMatch?.[2] || 'A'}`,
      beds: unitMatch?.[2] === 'B' ? 3 : 2,
      baths: 2,
      area: unitMatch?.[2] === 'B' ? 168 : 135,
      plan: fullFloor ? 'Full' : unitMatch?.[2] || 'A',
    };

document.title = `Moon Valley — ${residence.name}`;
document.querySelector('#property-name').textContent = `${residence.name} · Floor ${residence.floor}`;
document.querySelector('#bed-count').textContent = residence.beds;
document.querySelector('#bath-count').textContent = residence.baths;
document.querySelector('#area-count').textContent = residence.area;
document.querySelector('#unit-class').textContent = residence.plan;
document.querySelector('#floor-count').textContent = residence.floor;
document.querySelector('.property-address').textContent = 'Moon Valley Residences, Nairobi, Kenya';
document.querySelector('.back-button').href = `index.html?view=${query.get('view') === 'night' ? 'night' : 'day'}#top`;
document.querySelectorAll('.room-hotspot').forEach((link) => {
  link.href = `room.html?room=${encodeURIComponent(link.dataset.room)}&unit=${encodeURIComponent(residence.id)}`;
});

const utilityDetails = {
  water: ['WATER ROUTE', 'Supply and drainage', 'Blue lines trace wet areas and service runs.'],
  daylight: ['DAYLIGHT STUDY', 'East and north exposure', 'Natural light shown across the residence plan.'],
  electricity: ['ELECTRICAL PLAN', 'Lighting and power points', 'Switches and outlets shown across the rooms.'],
  gas: ['GAS ROUTE', 'Kitchen connection', 'Gas service shown at the kitchen zone.'],
  ac: ['CLIMATE CONTROL', 'Cooling and air flow', 'Air conditioning routes through the residence.'],
};

const utilityReadout = document.querySelector('.utility-readout');
const utilityLayers = [...document.querySelectorAll('.utility-overlay')];
document.querySelectorAll('.utility-tabs button').forEach((button) => {
  button.addEventListener('click', () => {
    const layerName = button.dataset.layer;
    document.querySelectorAll('.utility-tabs button').forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab === button));
    });
    utilityLayers.forEach((layer) => {
      layer.hidden = layer.dataset.overlay !== layerName;
    });
    const [label, title, description] = utilityDetails[layerName];
    utilityReadout.querySelector('.readout-label').textContent = label;
    utilityReadout.querySelector('strong').textContent = title;
    utilityReadout.querySelector('small').textContent = description;
  });
});

const planCanvas = document.querySelector('#plan-canvas');
document.querySelectorAll('.view-button, .floor-locator').forEach((button) => {
  button.addEventListener('click', () => {
    const view = button.dataset.planView;
    document.querySelectorAll('.view-button').forEach((item) => {
      item.classList.toggle('is-active', item === button);
    });
    planCanvas.classList.toggle('is-room-view', view === 'room');
    planCanvas.classList.toggle('is-map-view', view === 'map');
  });
});

document.querySelectorAll('.similar-unit').forEach((link) => {
  const target = new URL(link.href, window.location.href);
  target.searchParams.set('view', query.get('view') === 'night' ? 'night' : 'day');
  link.href = target.href;
});
