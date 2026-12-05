const params = new URLSearchParams(window.location.search);
const requestedRoom = params.get('room') || 'primary-bath';
const requestedUnit = params.get('unit') || '20A';
const floorMatch = requestedUnit.match(/^([1-9]\d?)[AB]$/);
const unitMatch = requestedUnit.match(/^([1-9]\d?)([AB])$/);
const floor = requestedUnit.startsWith('C') ? 'CROWN' : floorMatch?.[1] || '20';
const residenceName = requestedUnit.startsWith('C') ? 'PENTHOUSE' : `RESIDENCE ${unitMatch?.[2] || 'A'}`;

const rooms = {
  living: {
    title: 'Living & Kitchen',
    description: 'Open-plan living, dining and kitchen.',
    focus: [0.43, 0.49],
  },
  'primary-bedroom': {
    title: 'Primary Bedroom',
    description: 'A quiet suite with full-height glazing and terrace access.',
    focus: [0.77, 0.5],
  },
  'second-bedroom': {
    title: 'Second Bedroom',
    description: 'A flexible bedroom with fitted storage and garden views.',
    focus: [0.76, 0.66],
  },
  'primary-bath': {
    title: 'Primary Bath',
    description: 'Double vanity, stone finishes and a glass-enclosed shower.',
    focus: [0.89, 0.43],
  },
  terrace: {
    title: 'Private Terrace',
    description: 'An open-air extension of the living space.',
    focus: [0.29, 0.76],
  },
};

const room = rooms[requestedRoom] || rooms['primary-bath'];
const stage = document.querySelector('.render-stage');
const render = document.querySelector('.room-render');
document.title = `Moon Valley — ${room.title}`;
document.querySelector('#room-title').textContent = room.title;
document.querySelector('#room-description').textContent = room.description;
document.querySelector('#room-floor').textContent = floor;
document.querySelector('#room-residence').textContent = residenceName;
render.alt = `${room.title} view from the Moon Valley apartment render`;

document.querySelector('.back-floorplan').href = `apartment.html?unit=${encodeURIComponent(requestedUnit)}`;
document.querySelectorAll('[data-room-link]').forEach((link) => {
  const roomId = link.dataset.roomLink;
  link.href = `room.html?room=${encodeURIComponent(roomId)}&unit=${encodeURIComponent(requestedUnit)}`;
});
const activeRoomLink = [...document.querySelectorAll('.room-nav a')]
  .find((link) => link.href.includes(`room=${encodeURIComponent(requestedRoom)}`) || link.getAttribute('href')?.includes(`room=${requestedRoom}`));
activeRoomLink?.classList.add('is-active');

function frameRoom() {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const containScale = Math.min(width / 1376, height / 768);
  const zoom = width <= 700 ? 1.35 : 2.05;
  const imageWidth = 1376 * containScale * zoom;
  const imageHeight = 768 * containScale * zoom;
  render.style.width = `${imageWidth}px`;
  render.style.height = `${imageHeight}px`;
  render.style.left = `${width / 2 - room.focus[0] * imageWidth}px`;
  render.style.top = `${height / 2 - room.focus[1] * imageHeight}px`;
}

if (render.complete) frameRoom();
else render.addEventListener('load', frameRoom, { once: true });
window.addEventListener('resize', frameRoom);
