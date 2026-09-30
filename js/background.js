import { KEYS, load, save } from './storage.js';

// Bundled, original artwork (see assets/backgrounds/CREDITS.md).
export const BACKGROUNDS = [
  { id: 'sunny-beach', name: 'Sunny beach', file: 'assets/backgrounds/sunny-beach.svg' },
  { id: 'rainy-sea', name: 'Rainy sea', file: 'assets/backgrounds/rainy-sea.svg' },
  { id: 'rainforest', name: 'Rainforest', file: 'assets/backgrounds/rainforest.svg' },
  { id: 'circeo', name: 'Monte Circeo, Sabaudia', file: 'assets/backgrounds/circeo.svg' },
];

const DEFAULT_ID = BACKGROUNDS[0].id;

function findBackground(id) {
  return BACKGROUNDS.find((bg) => bg.id === id) ?? BACKGROUNDS[0];
}

function applyBackground(id) {
  const bg = findBackground(id);
  document.body.style.backgroundImage = `url("${bg.file}")`;
}

export async function initBackground(container) {
  const savedId = findBackground(await load(KEYS.background, DEFAULT_ID)).id;
  applyBackground(savedId);

  for (const bg of BACKGROUNDS) {
    const option = document.createElement('label');
    option.className = 'bg-option';
    option.style.backgroundImage = `url("${bg.file}")`;

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'background';
    radio.value = bg.id;
    radio.checked = bg.id === savedId;
    radio.className = 'visually-hidden';

    const name = document.createElement('span');
    name.className = 'visually-hidden';
    name.textContent = bg.name;

    option.title = bg.name;
    option.append(radio, name);
    container.append(option);
  }

  container.addEventListener('change', async (event) => {
    const id = event.target.value;
    applyBackground(id);
    await save(KEYS.background, id);
  });
}
