// Add a world with an illustration and its pin coordinates (% of the panorama).
// Leave href empty until the public destination has been verified.
const worlds = [
  { name: 'Dunes', art: 'dunes.webp', x: 71.7, y: 33,
    summary: 'Explore the Dune films and 23 novels, with original posters and 21 imagined film campaigns.',
    note: 'What would a film of God Emperor of Dune look like? Browse original posters for 21 imagined films, then trace the stories from the books to the screen.',
    href: 'https://dunes.gumloft.cc/', label: 'Explore Dunes' },
  { name: 'Wirelark', art: 'wirelark.webp', x: 54.05, y: 48.5,
    summary: 'Catch up on global AI news with a daily briefing, a world map and an archive.',
    note: 'Tune in to the day’s AI stories from around the world. Follow a story back to its source, or explore the map to see what’s happening in a particular country.',
    href: 'http://wirelark.gumloft.cc/', label: 'Read Wirelark' },
  { name: 'Keno', art: 'keno.webp', x: 87.6, y: 69.8,
    summary: 'Meet Australian wildlife through illustrated short stories and original quotes.',
    note: 'Start with a quote and read the story behind it. Each illustrated encounter leads to a real Australian animal and sources about its conservation.',
    href: 'https://keno.gumloft.cc/', label: 'Explore Keno' },
  { name: 'Wanderwren', art: 'wanderwren.webp', x: 59.6, y: 88.5,
    summary: 'Find Australian places worth a detour, with illustrated field notes, a map and walks you can save.',
    note: 'Look for a platypus in Burnie, walk through rainforest to Depot Beach or follow the story of a shipwreck in Geraldton. Save your favourite stops to plan a trip.',
    href: 'https://wanderwren.gumloft.cc/', label: 'Open the field guide' }
];
const find = id => document.getElementById(id);
const modal = find('dismiss').closest('dialog');
const arrow = '<svg aria-hidden="true" class="icon"><use href="#arrow"/></svg>';
const theme = find('theme');
function setNight(enabled) {
  document.documentElement.toggleAttribute('data-night', enabled);
  theme.setAttribute('aria-pressed', String(enabled));
  theme.title = enabled ? 'Switch to day' : 'Switch to night';
  theme.querySelector('use').setAttribute('href', enabled ? '#sun' : '#moon');
  document.querySelector('meta[name=theme-color]').content = enabled ? '#111e33' : '#fcf5e8';
}
try { setNight(localStorage.getItem('gumloft-night') === 'true'); } catch {}
theme.onclick = () => {
  const night = !document.documentElement.hasAttribute('data-night');
  setNight(night);
  try { localStorage.setItem('gumloft-night', String(night)); } catch {}
};
function show(world) {
  const photo = world ? world.art : (document.documentElement.hasAttribute('data-night') ? 'night.webp' : 'day.webp');
  const title = world ? world.name : 'About Gumloft';
  const text = world ? world.note : 'Gumloft is a collection of independent projects. The planet marks Dunes, the radio tower carries Wirelark’s news, the gum tree is home to Keno and a blue fairywren points the way to Wanderwren. Pick a marker to explore the landscape, or switch to night to see it under the stars.';
  let action = '<div class="choices"></div>';
  if (world) action = world.href ? `<a class="pill" href="${world.href}">${world.label} ${arrow}</a>` : `<small>${world.label}</small>`;
  find('story').innerHTML = `<img src="${photo}" alt=""><section><h2 id="story-title">${title}</h2><p>${text}</p>${action}</section>`;
  if (!world) worlds.forEach(w => {
    const choice = document.createElement('button');
    choice.textContent = w.name;
    choice.onclick = () => show(w);
    modal.querySelector('.choices').append(choice);
  });
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  find('dismiss').focus({preventScroll: true});
}
worlds.forEach(w => {
  const pin = document.createElement('button');
  pin.className = 'pin';
  pin.style.left = `${w.x}%`;
  pin.style.top = `${w.y}%`;
  pin.setAttribute('aria-label',`Discover ${w.name}`);
  pin.setAttribute('aria-haspopup','dialog');
  pin.innerHTML = `<i aria-hidden="true"></i><span>${w.name}</span>`;
  pin.onclick = () => show(w);
  find('pins').append(pin);
  const card = document.createElement(w.href ? 'a' : 'article');
  card.className = 'world';
  if (w.href) card.href = w.href;
  const badge = w.href ? '' : '<span class="badge">Coming soon</span>';
  card.innerHTML = `<span class="thumb"><img src="${w.art}" width="960" height="480" alt="">${badge}</span><h3>${w.name}<span class="goto">${w.href ? arrow : '+'}</span></h3><p>${w.summary}</p>`;
  if (!w.href) {
    const preview = document.createElement('button');
    preview.className = 'preview';
    preview.setAttribute('aria-label', `Preview ${w.name}`);
    preview.setAttribute('aria-haspopup', 'dialog');
    preview.onclick = () => show(w);
    card.append(preview);
  }
  find('directory').append(card);
});
find('dismiss').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
find('about').onclick = () => show(null);
let last = -1;
find('shuffle').onclick = () => {
  const pool = worlds.map((_,i) => i).filter(i => i !== last);
  last = pool[Math.floor(Math.random() * pool.length)] ?? 0;
  show(worlds[last]);
};

const poster = find('lightbox');
find('enlarge').onclick = event => {
  if (!poster.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  poster.showModal();
};
poster.onclick = event => { if (event.target === poster) poster.close(); };
