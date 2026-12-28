{
const $ = s => document.querySelector(s), KEY = 'animal-zoo-v1';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ico = k => `<i>${ART.item(k)}</i>`, coin = n => `${ico('coin')}${n}`, pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---- Numbers to tune ----
const FOOD_COINS = 3, WATER_COINS = 2, CUDDLE_COINS = 1, HEARTS = 5, WALL_HITS = 5, HEART_PAY = 2, DECOR_PAY = 2, PLOTS = 3, SPOTS = 4;
const FOOD_FRIEND = 3, WATER_FRIEND = 1, PET_FRIEND = 2, PLAY_FRIEND = 4, FRIEND_TIMES = 4; // friendship points; petting and playing again the same day gives 1 point, up to this many times
// Breaking a wall opens the next area and unlocks three animals and some decorations.
const AREAS = [{ name: 'Bamboo Meadow' }, { name: 'Sunny Savanna', hit: 20 }, { name: 'Leafy Jungle', hit: 35 }, { name: 'Splash River', hit: 50 }, { name: 'Autumn Forest', hit: 70 }, { name: 'Snowy Shore', hit: 90 }, { name: 'Flamingo Lagoon', hit: 110 }, { name: 'Golden Desert', hit: 130 }, { name: 'Rocky Ridge', hit: 150 }];
// area: which wall unlocks it. also: other things it eats, so they are never offered as a wrong answer.
const KINDS = {
  panda:    { label: 'Panda', area: 0, cost: 0, food: 'bamboo', names: ['Mochi', 'Dumpling', 'Bao'], fact: 'Pandas can spend more than 10 hours a day eating bamboo.' },
  rabbit:   { label: 'Rabbit', area: 0, cost: 40, food: 'carrot', also: ['grass', 'leaves', 'berries', 'banana'], names: ['Clover', 'Hopper', 'Biscuit'], fact: 'A happy rabbit jumps and twists in the air. It’s called a binky.' },
  redpanda: { label: 'Red panda', area: 0, cost: 70, food: 'bamboo', also: ['berries', 'leaves', 'bugs'], names: ['Maple', 'Ember', 'Rusty'], fact: 'Red pandas wrap their fluffy tail around themselves like a blanket.' },
  zebra:    { label: 'Zebra', area: 1, cost: 90, food: 'grass', also: ['leaves', 'carrot'], names: ['Ziggy', 'Stripes', 'Domino'], fact: 'No two zebras have the same stripes.' },
  giraffe:  { label: 'Giraffe', area: 1, cost: 110, food: 'leaves', also: ['carrot', 'grass'], names: ['Twiggy', 'Sky', 'Pepper'], fact: 'Giraffes have long, dark tongues for pulling leaves off trees.' },
  lion:     { label: 'Lion', area: 1, cost: 130, food: 'meat', also: ['fish'], names: ['Leo', 'Honey', 'Sunny'], fact: 'A lion’s roar can be heard about 5 miles away.' },
  bird:     { label: 'Parrot', area: 2, cost: 140, food: 'seeds', also: ['berries', 'banana', 'melon', 'leaves', 'carrot'], names: ['Kiwi', 'Skittles', 'Mango'], fact: 'Parrots use their feet like hands to hold their food.' },
  monkey:   { label: 'Monkey', area: 2, cost: 160, food: 'banana', also: ['berries', 'melon', 'leaves', 'bugs', 'seeds'], names: ['Coco', 'Momo', 'Noodle'], fact: 'Many monkeys groom each other to show they are friends.' },
  tiger:    { label: 'Tiger', area: 2, cost: 190, food: 'meat', also: ['fish'], names: ['Tango', 'Marmalade', 'Zara'], fact: 'Tigers love water and are strong swimmers.' },
  frog:     { label: 'Frog', area: 3, cost: 180, food: 'bugs', names: ['Lily', 'Hoppy', 'Pickle'], fact: 'Frogs drink through their skin.' },
  hippo:    { label: 'Hippo', area: 3, cost: 220, food: 'grass', also: ['melon', 'leaves', 'carrot'], names: ['Puddles', 'Bubba', 'Plum'], fact: 'A hippo can hold its breath for about 5 minutes.' },
  elephant: { label: 'Elephant', area: 3, cost: 250, food: 'melon', also: ['grass', 'leaves', 'banana', 'bamboo', 'carrot', 'berries'], names: ['Peanut', 'Ellie', 'Bubbles'], fact: 'Elephants use their trunk to squirt water into their mouth.' },
  fox:      { label: 'Fox', area: 4, cost: 240, food: 'berries', also: ['meat', 'fish', 'bugs', 'melon', 'banana'], names: ['Copper', 'Scout', 'Ginger'], fact: 'A fox can hear a mouse moving under the snow.' },
  koala:    { label: 'Koala', area: 4, cost: 270, food: 'leaves', names: ['Snooze', 'Gumdrop', 'Matilda'], fact: 'Koalas can sleep for up to 20 hours a day.' },
  owl:      { label: 'Owl', area: 4, cost: 300, food: 'bugs', also: ['meat', 'fish'], names: ['Hoot', 'Luna', 'Acorn'], fact: 'An owl can turn its head three quarters of the way around.' },
  penguin:  { label: 'Penguin', area: 5, cost: 300, food: 'fish', names: ['Waddles', 'Pebble', 'Snowy'], fact: 'Penguins can’t fly, but they are super fast swimmers.' },
  seal:     { label: 'Seal', area: 5, cost: 340, food: 'fish', names: ['Splash', 'Whiskers', 'Marina'], fact: 'Seals can nap in the water.' },
  polarbear:{ label: 'Polar bear', area: 5, cost: 400, food: 'meat', also: ['fish', 'berries'], names: ['Frost', 'Nanook', 'Marshmallow'], fact: 'Under its white fur, a polar bear’s skin is black.' },
  flamingo: { label: 'Flamingo', area: 6, cost: 420, food: 'bugs', also: ['fish', 'seeds', 'grass'], names: ['Rosie', 'Flora', 'Pinky'], fact: 'Flamingos turn pink because of the food they eat.' },
  tortoise: { label: 'Tortoise', area: 6, cost: 450, food: 'grass', also: ['leaves', 'berries', 'melon', 'carrot', 'banana', 'bamboo'], names: ['Shelly', 'Turbo', 'Pebbles'], fact: 'Some giant tortoises live for more than 100 years.' },
  crocodile:{ label: 'Crocodile', area: 6, cost: 480, food: 'fish', also: ['meat'], names: ['Snappy', 'Chomp', 'Moss'], fact: 'A crocodile can’t stick out its tongue.' },
  camel:    { label: 'Camel', area: 7, cost: 500, food: 'grass', also: ['leaves', 'carrot', 'seeds', 'melon', 'bamboo'], names: ['Sandy', 'Humphrey', 'Dusty'], fact: 'A camel’s hump stores fat, not water.' },
  meerkat:  { label: 'Meerkat', area: 7, cost: 530, food: 'bugs', also: ['meat', 'seeds', 'berries', 'melon'], names: ['Pip', 'Zuri', 'Peek'], fact: 'Meerkats take turns standing guard while the others look for food.' },
  kangaroo: { label: 'Kangaroo', area: 7, cost: 560, food: 'grass', also: ['leaves', 'carrot', 'bamboo'], names: ['Joey', 'Skippy', 'Boomer'], fact: 'A newborn kangaroo is about as big as a jelly bean.' },
  gorilla:  { label: 'Gorilla', area: 8, cost: 600, food: 'leaves', also: ['bamboo', 'banana', 'berries', 'grass', 'melon', 'bugs', 'carrot'], names: ['Kong', 'Willow', 'Moki'], fact: 'Every gorilla has its own nose print, like a fingerprint.' },
  rhino:    { label: 'Rhino', area: 8, cost: 650, food: 'grass', also: ['leaves', 'berries', 'melon', 'bamboo', 'carrot'], names: ['Tank', 'Daisy', 'Rumble'], fact: 'A rhino’s horn is made of the same stuff as your fingernails.' },
  cheetah:  { label: 'Cheetah', area: 8, cost: 700, food: 'meat', also: ['fish'], names: ['Dash', 'Zoom', 'Amber'], fact: 'Cheetahs are the fastest animals on land.' },
};
const ORDER = Object.keys(KINDS), low = k => KINDS[k].label.toLowerCase(), many = k => k === 'fox' ? 'foxes' : low(k) + 's', an = k => /^[aeiou]/.test(low(k)) ? 'an ' + low(k) : 'a ' + low(k);
const FOODS = { bamboo: 'Bamboo', seeds: 'Seeds', meat: 'Meat', grass: 'Grass', melon: 'Melon', leaves: 'Leaves', banana: 'Banana', fish: 'Fish', carrot: 'Carrot', berries: 'Berries', bugs: 'Bugs' };
const DECOR = {
  flowers: ['Flower bed', 25, 0], bench: ['Bench', 20, 0], balloons: ['Balloons', 30, 0], lamp: ['Lamp', 35, 0], topiary: ['Bear bush', 50, 1], icecream: ['Ice cream cart', 60, 1], pond: ['Duck pond', 75, 2],
  slide: ['Slide', 90, 2], fountain: ['Fountain', 100, 3], train: ['Zoo train', 130, 3], carousel: ['Carousel', 170, 4], rainbow: ['Rainbow', 200, 4], statue: ['Gold statue', 250, 5], castle: ['Castle', 400, 5],
};
const RANKS = [[0, 'New zookeeper'], [150, 'Junior zookeeper'], [500, 'Zookeeper'], [1200, 'Senior zookeeper'], [2500, 'Animal expert'], [4500, 'Zoo director'], [7000, 'Zoo legend'], [12000, 'Zoo superstar']];

// ---- Workers ----
// Each worker looks after up to JOBS animals a day. Days spent with one animal and with its species are counted; enough of them make an expert, and each species expert makes room for one more of that animal.
const JOBS = 2, PAL_EXPERT = 3, KIND_EXPERT = 5, HERD = 3, HIRE = [60, 110, 180, 260, 360, 480, 620, 800], EXTRA = 60;
const WORKERS = [
  { name: 'Rosa', about: 'Rosa sings to the animals while they eat.', look: { skin: '#c68655', hair: 'braids', hairColor: '#2f2430', eyes: '#7a4a2f', outfit: 'overalls', color: '#e2604f', hat: 'none', extra: 'none', back: 'none' } },
  { name: 'Finn', about: 'Finn used to walk every dog on the street.', look: { skin: '#ffe0c7', hair: 'spiky', hairColor: '#c9452f', eyes: '#4c9a5c', outfit: 'tee', color: '#7cbf67', hat: 'cap', extra: 'freckles', back: 'none' } },
  { name: 'Amara', about: 'Amara knows a fact about every animal.', look: { skin: '#6b412a', hair: 'curly', hairColor: '#2f2430', eyes: '#3a2f38', outfit: 'keeper', color: '#ffd04f', hat: 'none', extra: 'glasses', back: 'none' } },
  { name: 'Kenji', about: 'Kenji is quiet, so shy animals like him.', look: { skin: '#f9c9a0', hair: 'short', hairColor: '#2f2430', eyes: '#3a2f38', outfit: 'hoodie', color: '#6b82d6', hat: 'none', extra: 'none', back: 'pack' } },
  { name: 'Bea', about: 'Bea never forgets a birthday, even a tortoise’s.', look: { skin: '#e5a878', hair: 'bob', hairColor: '#8d74d8', eyes: '#7d6bb8', outfit: 'overalls', color: '#b07ad6', hat: 'beanie', extra: 'none', back: 'none' } },
  { name: 'Omar', about: 'Omar can whistle like twelve different birds.', look: { skin: '#99613b', hair: 'short', hairColor: '#5e3a28', eyes: '#7a4a2f', outfit: 'keeper', color: '#57b5d9', hat: 'safari', extra: 'none', back: 'none' } },
  { name: 'Tilly', about: 'Tilly gives the best scratches behind the ears.', look: { skin: '#ffe0c7', hair: 'pigtails', hairColor: '#f3cf73', eyes: '#3f7fb5', outfit: 'dress', color: '#f090b4', hat: 'bow', extra: 'none', back: 'none' } },
  { name: 'Marcus', about: 'Marcus wants to meet every animal in the world.', look: { skin: '#6b412a', hair: 'spiky', hairColor: '#2f2430', eyes: '#7a4a2f', outfit: 'sporty', color: '#f5a03c', hat: 'none', extra: 'none', back: 'none' } },
];
const palExpert = (w, p) => (w.bond[p.id] || 0) >= PAL_EXPERT, kindExpert = (w, k) => (w.kinds[k] || 0) >= KIND_EXPERT;
const herd = k => S.pals.filter(p => p.kind === k), room = k => Math.min(HERD, 1 + S.staff.filter(w => kindExpert(w, k)).length), species = () => new Set(S.pals.map(p => p.kind)).size;
const minder = p => S.staff.find(w => w.on?.includes(p.id));

// ---- Saving: this device first, then a private cloud copy if there is one ----
const PAL = { food: false, water: false, love: false, pets: 0, plays: 0, bond: 0, wear: {} }; // what a new animal starts with
const starter = () => ({ ...PAL, wear: {}, id: 1, kind: 'panda', name: 'Mochi', plot: 0, hearts: 2 });
const fresh = () => ({ v: 3, run: 1, n: 0, day: 1, coins: 0, fp: 0, own: {}, area: 0, hits: 0, me: null, zoo: 'My Zoo', pals: [starter()], decor: {}, bag: {}, known: [], staff: [], mute: false, won: false, st: { earned: 0, spent: 0, games: 0, fed: 0, cuddles: 0, plays: 0, friend: 0, best: {} } });
function upgrade(o) { // A zoo from the first version keeps its animals, coins, names and decorations.
  const s = fresh(); s.run = o.run; s.n = o.n + 1; s.day = Math.max(1, o.day); s.coins = o.coins; s.mute = !!o.mute; s.st.earned = o.coins + o.wall * 40;
  if (o.pals.length) s.pals = o.pals.map((p, i) => ({ ...PAL, wear: {}, id: i + 1, kind: p.kind, name: p.name, plot: i, hearts: Math.max(1, Math.min(HEARTS, p.hearts + 1)) }));
  s.area = Math.min(AREAS.length - 1, Math.floor((s.pals.length - 1) / PLOTS)); o.decor.filter(k => DECOR[k]).forEach((k, i) => { if (i < (s.area + 1) * SPOTS) s.decor[i] = k; else s.bag[k] = 1; }); return s;
}
function upgrade3(s) { // A zoo from the second version keeps everything and gets friendship points for the care already given.
  const f = fresh(); s.v = 3; s.n++; s.own = {}; s.st = { ...f.st, ...s.st }; s.fp = s.st.friend = Math.min(60, s.st.fed + s.st.cuddles); s.won = false; s.pals = s.pals.map(p => ({ ...PAL, wear: {}, ...p })); return s;
}
function check(s) {
  try {
    if (s?.v === 1 && Array.isArray(s.pals) && Array.isArray(s.decor) && s.pals.every(p => KINDS[p.kind])) return upgrade(s);
    if ((s?.v === 2 || s?.v === 3) && s.pals.length && s.pals.every(p => KINDS[p.kind]) && s.st && s.decor && s.bag && AREAS[s.area]) { s.staff ||= []; return s.v === 2 ? upgrade3(s) : s; }
  } catch {} return null;
}
// Every player has a zoo of their own, under their own id, on this device and in the cloud copy.
const PRE = 'animal-zoo-p-', LAST = 'animal-zoo-last', zoos = {}, dirty = new Set();
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7), copyOf = o => JSON.parse(JSON.stringify(o));
const ahead = (a, b) => a.run > b.run || (a.run === b.run && a.n > b.n);
const players = () => Object.values(zoos).sort((a, b) => a.born - b.born);
let S = fresh(), cloud = null, cloudBusy = false, choosing = false;
function keep(z) { zoos[z.pid] = z; try { localStorage.setItem(PRE + z.pid, JSON.stringify(z)); } catch {} }
function drop(z) { delete zoos[z.pid]; dirty.delete(z.pid); try { localStorage.removeItem(PRE + z.pid); } catch {} }
function sameZoo(a, b) { // Is one of these an earlier moment of the other? If that isn't certain they count as two players, so nothing is lost.
  const [lo, hi] = ahead(a, b) ? [b, a] : [a, b]; if (lo.run !== hi.run || (lo.me && lo.me.name !== hi.me?.name)) return false;
  return lo.day <= hi.day && ['earned', 'fed', 'cuddles', 'plays', 'games'].every(k => (lo.st[k] || 0) <= (hi.st[k] || 0)) && lo.pals.every(p => hi.pals.some(q => q.id === p.id && q.kind === p.kind));
}
try {
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k.startsWith(PRE)) continue; let z = null; try { z = check(JSON.parse(localStorage.getItem(k))); } catch {} if (z) { z.pid = k.slice(PRE.length); z.born ||= 1; zoos[z.pid] = z; } }
  if (!localStorage.getItem(LAST)) { // First time here since players got their own zoos: the zoo saved before becomes a player. The old copy stays where it was.
    const z = check(JSON.parse(localStorage.getItem(KEY))); if (z && (z.me || z.pals.length > 1 || z.coins)) keep({ ...z, pid: newId(), born: 1, old: true });
    localStorage.setItem(LAST, '-');
  }
  S = zoos[localStorage.getItem(LAST)] || players()[0] || S;
} catch {}
function save() {
  if (!S.me) return; // a new player is stored once their zookeeper is made
  S.pid ||= newId(); S.born ||= Date.now(); S.n++; keep(S); try { localStorage.setItem(LAST, S.pid); } catch {}
  dirty.add(S.pid); pushCloud();
}
async function pushCloud() {
  if (!cloud || cloudBusy || !dirty.size) return;
  const id = [...dirty][0]; let ok = true; cloudBusy = true; dirty.delete(id); try { await cloud(id).set(copyOf(zoos[id])); } catch { ok = false; dirty.add(id); }
  setTimeout(() => { cloudBusy = false; if (ok) pushCloud(); }, dirty.size && ok ? 400 : 2500); // after a failure the next save tries again
}
(async () => { // People who are not signed in have no cloud copy; their zoos stay on their device.
  try {
    const db = await window.claude?.use?.('db'); if (!db) return;
    const id = await (await window.claude.use('user'))?.id(); if (!id) return;
    const snap = await db.collection(`data/users/${id}`).get(); if (snap.metadata?.fromCache || snap.docs.some(d => d.metadata?.fromCache)) return;
    const was = S, take = z => { keep(z); if (S.pid === z.pid) S = z; }, inCloud = new Set(); let one = null;
    for (const d of snap.docs) {
      const far = check(copyOf(d.data())); if (!far) continue; if (d.id === 'save') { one = far; continue; } if (!d.id.startsWith('p-')) continue;
      far.pid = d.id.slice(2); far.born ||= 1; const near = zoos[far.pid]; if (!near || ahead(far, near)) take(far); if (!near || !ahead(near, far)) inCloud.add(far.pid);
    }
    if (one) { // The single zoo that this account had before players: it becomes a player once, and its own document is left alone.
      const from = one.run + '.' + one.n, known = players().filter(z => !z.old);
      if (!known.some(z => z.from === from)) {
        const z = known.find(z => sameZoo(z, one)), next = z && !ahead(one, z) ? { ...z, from } : { ...one, from, pid: z ? z.pid : zoos.first ? newId() : 'first', born: z ? z.born : 1 };
        take(next); inCloud.delete(next.pid);
      }
    }
    for (const mine of players().filter(z => z.old)) { // a zoo from before players on this device: the same as one in the cloud, or someone else's?
      delete mine.old; const z = players().find(z => z !== mine && !z.old && sameZoo(z, mine)); if (!z) { keep(mine); continue; }
      const best = ahead(mine, z) ? { ...mine, pid: z.pid, born: z.born, from: z.from } : z; if (best !== z) inCloud.delete(z.pid); drop(mine); keep(best); if (S === mine || S.pid === z.pid) S = best;
    }
    if (S.pid) try { localStorage.setItem(LAST, S.pid); } catch {}
    cloud = pid => db.doc(`data/users/${id}/p-${pid}`); Object.keys(zoos).forEach(k => inCloud.has(k) || dirty.add(k)); pushCloud();
    if (choosing || (!S.pid && players().length && $('#who')?.value === '')) { if (!S.pid) S = players()[0]; draw(); who(); }
    else if ($('#no')) draw(); // someone is bringing a zoo here
    else if (S !== was && !playing) { closeSheet(true); draw(); if (!S.me) maker(true); }
  } catch {}
})();
function earn(k) { S.coins += k; S.st.earned += k; }
function spend(k) { S.coins -= k; S.st.spent += k; }

// ---- Sound ----
let ac;
function tone(f, t = .12, type = 'sine', v = .13, when = 0, to) {
  if (S.mute) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + when;
    o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + t);
    g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + t); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + t);
  } catch {}
}
const snd = {
  tap: () => tone(520, .07, 'triangle'), coin: () => { tone(988, .08, 'triangle'); tone(1319, .2, 'triangle', .13, .07); },
  yum: () => { tone(300, .08, 'square', .05); tone(360, .08, 'square', .05, .12); tone(300, .08, 'square', .05, .24); }, no: () => tone(220, .22, 'triangle', .12, 0, 150),
  drink: () => [0, .12, .24].forEach(w => tone(420, .09, 'sine', .14, w, 760)), smash: () => { tone(130, .3, 'sawtooth', .2, 0, 45); tone(80, .35, 'square', .12, .03, 35); },
  purr: () => [0, .16, .32].forEach(w => tone(250, .15, 'sine', .12, w, 330)),
  yay: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .22, 'triangle', .13, i * .1)), jump: () => tone(380, .13, 'sine', .1, 0, 720),
};

// ---- Little effects ----
const topFx = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'top' }));
function gain(k, el, icon = 'coin') {
  const r = el.getBoundingClientRect(), d = document.createElement('div');
  d.className = 'float'; d.innerHTML = `+${k}${ico(icon)}`; d.style.left = r.left + r.width / 2 - 34 + 'px'; d.style.top = r.top + 'px'; topFx.append(d);
  d.animate([{ transform: 'translateY(14px)', opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'translateY(-64px)', opacity: 0 }], 1300).onfinish = () => d.remove();
}
function burst(x, y, icon, many = 8, far = 120) {
  if (calm) return;
  for (let i = 0; i < many; i++) {
    const d = document.createElement('div'), s = 18 + Math.random() * 20, a = Math.random() * 6.28, q = far * (.4 + Math.random() * .8);
    d.className = 'bit'; d.style.cssText = `left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px`;
    if (icon === 'brick') { d.style.cssText += ';border:2px solid #55353a;border-radius:4px;background:#d88468'; d.style.height = s * .6 + 'px'; }
    else d.innerHTML = `<svg viewBox="0 0 64 64" width="${s}" height="${s}">${ART.item(icon).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
    topFx.append(d);
    d.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * q}px,${Math.sin(a) * q - 50}px) rotate(${a * 60}deg)`, opacity: 1, offset: .55 }, { transform: `translate(${Math.cos(a) * q * 1.3}px,${Math.sin(a) * q + 130}px) rotate(${a * 120}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 400, easing: 'ease-out' }).onfinish = () => d.remove();
  }
}
const wait = ms => new Promise(r => setTimeout(r, ms));

// ---- Sheets ----
const veil = $('#veil'), sheet = $('#sheet');
let onClose = null;
function openSheet(html, close = true, after) {
  choosing = false; sheet.className = ''; sheet.innerHTML = (close ? '<button class="x" data-close aria-label="Close">✕</button>' : '') + html; veil.hidden = false; onClose = after || null; WORLD.run(true, true);
  veil.dataset.close = close ? '1' : ''; sheet.scrollTop = 0; sheet.focus({ preventScroll: true });
}
function closeSheet(quiet) { if (veil.hidden) return; veil.hidden = true; choosing = false; SNAP.stop(); sheet.innerHTML = ''; if (!playing) WORLD.run(true); const f = onClose; onClose = null; if (!quiet && f) f(); }
veil.addEventListener('click', e => { if (e.target.closest('[data-close]:not(#veil)') || (e.target === veil && veil.dataset.close)) { snd.tap(); closeSheet(); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && !veil.hidden && veil.dataset.close) { closeSheet(); } });


// ---- The zoo you walk around in (drawn by world.js) ----
const at = plot => S.pals.find(p => p.plot === plot), cared = p => p.food && p.water && p.love, moodOf = p => p.hearts === 0 ? 'sick' : cared(p) ? 'happy' : 'ok';
const openPlots = () => (S.area + 1) * PLOTS, freePlot = () => { for (let i = 0; i < openPlots(); i++) if (!at(i)) return i; return -1; };
const freeSpot = () => { for (let i = 0; i < (S.area + 1) * SPOTS; i++) if (!S.decor[i]) return i; return -1; };
const needs = p => [!p.food && KINDS[p.kind].food, !p.water && 'water', !p.love && 'heart'].filter(Boolean);
const TAGS = { pal: p => `<b>${esc(p.name)}</b>${needs(p).map(ico).join('')}`, plot: '<b>+</b>', spot: '<b>+</b>', wall: '', worker: w => esc(w.name), look: w => WORKERS[w.k].look };
const spotOf = p => ({ type: 'pal', id: p.id, plot: p.plot });
let here = null; // what the zookeeper is standing next to
function draw() { WORLD.sync(S, !!AREAS[S.area + 1], TAGS); if (S.me) WORLD.setMe(S.me.look); hud(); nearby(here); }
function visit(t, jump) { WORLD.go(t, jump); if (!WORLD.ok) nearby(t); }
function hud() {
  $('#coins').textContent = S.coins; $('#fp').textContent = S.fp; $('#dayTag').textContent = 'Day ' + S.day; $('#mute').innerHTML = ico(S.mute ? 'soundOff' : 'soundOn');
  const f = $('#face'), k = JSON.stringify(S.me?.look); if (f.dataset.k !== k) { f.dataset.k = k; f.innerHTML = S.me ? SNAP.person(S.me.look) : ico('star'); }
  const c = AREAS[S.area + 1]?.hit, sad = S.pals.find(p => !cared(p) && !minder(p)), wait = S.pals.find(p => !cared(p)), idle = wait && S.staff.some(w => !w.on), next = ORDER.find(k => KINDS[k].area <= S.area && !S.pals.some(p => p.kind === k)); let t, go;
  if (idle) { t = 'Choose who your workers look after today.'; go = rota; }
  else if (sad) { t = `${sad.name} needs ${[!sad.food && 'food', !sad.water && 'water', !sad.love && 'petting'].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`; go = () => visit(spotOf(sad), WORLD.ok && Math.abs(Math.floor(sad.plot / PLOTS) * 32 - WORLD.me.z) > 60); }
  else if (next && S.coins >= KINDS[next].cost) { t = `You can get ${an(next)}! Open the shop.`; go = () => shop('pals'); }
  else if (next) { t = `${KINDS[next].cost - S.coins} more coins for ${an(next)}. Play a game!`; go = menu; }
  else if (c && S.coins >= c) { t = 'You can hit the wall! Tap here to walk there.'; go = () => visit({ type: 'wall' }); }
  else if (c) { t = `${c - S.coins} more coins to hit the wall. Play a game!`; go = menu; }
  else if (wait) { t = `${minder(wait).name} is looking after ${wait.name}.`; go = () => visit(spotOf(wait)); }
  else { t = 'Everyone is happy. Go to the next day!'; go = askNext; }
  $('#hint').textContent = t; $('#hint').onclick = () => { snd.tap(); go(); }; $('#bar [data-go=next]').classList.toggle('nudge', !sad);
}

// ---- The panel that opens when she walks up to something ----
const panel = $('#near'); let busy = false;
function nearby(t) {
  here = t; if (busy) return; const p = t?.type === 'pal' && S.pals.find(q => q.id === t.id); if (t?.type === 'pal' && !p) t = null; panel.hidden = !t; $('#hint').hidden = !!t; panel.className = t ? t.type : ''; panel.dataset.menu = '';
  if (!t) { WORLD.lift(0); return; }
  if (p) actions(p);
  else if (t.type === 'plot') { panel.innerHTML = `<button class="btn green" id="add">${ico('cart')}Add an animal here</button>`; $('#add').onclick = () => { snd.tap(); shop('pals', t.i); }; }
  else if (t.type === 'spot') { const k = S.decor[t.i]; panel.innerHTML = k ? `<b class="who">${DECOR[k][0]}</b><button class="btn plain" id="add">Change it</button>` : `<button class="btn green" id="add">${ico('star')}Add a decoration here</button>`; $('#add').onclick = () => { snd.tap(); k ? decorSheet(t.i) : shop('deco', t.i); }; }
  else wallPanel();
  WORLD.lift(Math.max(0, panel.offsetHeight * .5 + (innerHeight > innerWidth ? 20 : 40)));
}
function actions(p) {
  const k = KINDS[p.kind], tick = '<u>✓</u>';
  const mates = S.pals.filter(q => q.plot === p.plot), w = minder(p);
  panel.innerHTML = `${mates.length > 1 ? `<div class="mates">${mates.map(q => `<button data-m="${q.id}" aria-pressed="${q === p}">${esc(q.name)}${needs(q).length ? '' : ' ✓'}</button>`).join('')}</div>` : ''}<button class="who" id="about" aria-label="About ${esc(p.name)}"><b>${esc(p.name)}</b><span>${heartRow(p)}</span></button><p id="say" role="status">${w && !cared(p) ? `${esc(w.name)} is looking after ${esc(p.name)} today.` : say(p)}</p><div class="acts">
    <button data-a="food" ${p.food ? 'disabled' : ''}>${ico(k.food)}Feed${p.food ? tick : ''}</button><button data-a="water" ${p.water ? 'disabled' : ''}>${ico('water')}Water${p.water ? tick : ''}</button><button data-a="pet">${ico('heart')}Pet${p.love ? tick : ''}</button><button data-a="play">${ico('ball')}Play${p.plays ? tick : ''}</button><button data-a="dress">${ico('hanger')}Dress up</button></div>`;
  panel.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { snd.tap(); visit(spotOf(S.pals.find(q => q.id === +b.dataset.m))); });
  if (!p.food && !S.known.includes(p.kind)) panel.querySelector('[data-a=food] i').innerHTML = ART.item('bowl');
  $('#about').onclick = () => { snd.tap(); about(p); }; panel.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const a = b.dataset.a; if (busy) return; if (a === 'dress') { snd.tap(); return dressUp(p); } if (a === 'food' && !S.known.includes(p.kind)) { snd.tap(); return foods(p); } doIt(p, a === 'food' ? k.food : a === 'pet' ? 'heart' : a, b); });
}
const say = p => cared(p) ? (p.plays ? `${p.name} loves you!` : `${p.name} is happy. Want to play ball?`) : !p.food ? `${p.name} is hungry.` : !p.water ? `${p.name} is thirsty.` : `${p.name} wants to be petted.`;
function trayFor(p) {
  const k = KINDS[p.kind], rest = Object.keys(FOODS).filter(f => f !== k.food && !(k.also || []).includes(f)), out = [];
  for (let i = 0; i < 3; i++) out.push(rest[(p.id * 2 + i) % rest.length]); out.splice(p.id % 4, 0, k.food); return out;
}
function foods(p) { // The first time, she has to work out the right food.
  panel.innerHTML = `<p id="say" role="status">What do ${many(p.kind)} eat?</p><div class="acts">${trayFor(p).map(f => `<button data-f="${f}">${ico(f)}${FOODS[f]}</button>`).join('')}<button data-f="">${ico('back')}Back</button></div>`;
  panel.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const f = b.dataset.f; if (!f) { snd.tap(); return nearby(here); } if (f !== KINDS[p.kind].food) { snd.no(); b.disabled = true; $('#say').textContent = `That’s not ${low(p.kind)} food. Try another one!`; return; } doIt(p, f, b); });
}
function give(p, what) { // Returns the coins and friendship points earned. Food, water and the first petting each count once a day.
  const field = what === 'heart' ? 'love' : what === 'water' ? 'water' : what === 'play' ? 'plays' : 'food'; let c = 0, f = 0;
  if (field === 'plays' || field === 'love') { const n = field === 'love' ? p.pets : p.plays; f = n ? (n < FRIEND_TIMES ? 1 : 0) : field === 'love' ? PET_FRIEND : PLAY_FRIEND; if (field === 'love') { c = p.love ? 0 : CUDDLE_COINS; p.love = true; p.pets++; S.st.cuddles++; } else { p.plays++; S.st.plays++; } }
  else if (!p[field]) { p[field] = true; c = field === 'water' ? WATER_COINS : FOOD_COINS; f = field === 'water' ? WATER_FRIEND : FOOD_FRIEND; S.st.fed++; if (field === 'food' && !S.known.includes(p.kind)) S.known.push(p.kind); }
  if (c && cared(p) && p.hearts < HEARTS) p.hearts++; earn(c); S.fp += f; S.st.friend += f; p.bond += f; save(); return [c, f];
}
async function doIt(p, what, el) {
  if (busy) return; busy = true; const was = cared(p); panel.classList.add('wait'); $('#say').textContent = what === 'heart' ? `${p.name} loves being petted!` : what === 'play' ? 'Catch the ball!' : what === 'water' ? 'Slurp, slurp!' : 'Yum, yum!';
  setTimeout(() => what === 'heart' ? snd.purr() : what === 'play' ? snd.jump() : what === 'water' ? snd.drink() : snd.yum(), what === 'play' ? 200 : 600);
  await WORLD.act(p, what); const [c, f] = give(p, what), r = el.isConnected ? el : panel; if (c) gain(c, r); if (f) setTimeout(() => gain(f, r, 'friend'), c ? 330 : 0); if (c) snd.coin(); else snd.tap();
  if (!was && cared(p)) { snd.yay(); WORLD.float(p, 'heart', 14); WORLD.cheer(); } busy = false; panel.classList.remove('wait'); WORLD.sync(S, !!AREAS[S.area + 1], TAGS); hud(); nearby(here);
}
const heartRow = p => Array.from({ length: HEARTS }, (_, i) => ico(i < p.hearts ? 'heart' : 'empty')).join('');
function nameBox(p) { const i = $('#nm'); if (!i) return; i.oninput = () => { const v = i.value.trim().slice(0, 12); if (v) { p.name = v; save(); } }; i.onkeydown = e => { if (e.key === 'Enter') i.blur(); }; }
function model(p) { const r = MODELS.animal(p.kind), w = p.wear || {}; MODELS.put(r, 'hat', w.hat, w.hatC || '#d9405a'); MODELS.put(r, 'neck', w.neck, w.neckC || '#3f7fd6'); MODELS.dress(r, w.coat, w.coatC || '#3f8fd0'); MODELS.dye(r, w.dye); return r; }
function about(p) {
  openSheet(`<div class="stand" id="stand"></div><label class="name" for="nm"><input id="nm" maxlength="12" autocomplete="off" aria-label="Name" value="${esc(p.name)}"></label><div class="hearts">${heartRow(p)}</div><p>${KINDS[p.kind].label}. You have earned ${p.bond} friendship points together.</p>${S.staff.length ? `<div class="crewline">${S.staff.map(w => `<button data-w="${w.id}">${ART.worker(w.k)}<b>${esc(w.name)}</b>${pips(w.bond[p.id], PAL_EXPERT)}</button>`).join('')}</div>` : ''}<p class="fact">${KINDS[p.kind].fact}</p><div class="row"><button class="btn" id="dr">${ico('hanger')}Dress up</button><button class="btn green" data-close>Done</button></div>`, true, draw);
  SNAP.show($('#stand'), model(p)); nameBox(p); sheet.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { snd.tap(); badge(S.staff.find(w => w.id === +b.dataset.w)); }); $('#dr').onclick = () => { snd.tap(); dressUp(p); };
}

// ---- Things that cost friendship points ----
const PAL_SHOP = {
  hat: ['Hats', { none: 0, bow: 10, party: 12, cap: 15, flower: 15, safari: 20, beanie: 20, cowboy: 25, bunny: 25, crown: 40, wizard: 40, tiara: 45 }],
  neck: ['Neck', { none: 0, collar: 8, bandana: 10, bowtie: 12, scarf: 15, lei: 20, medal: 30 }],
  coat: ['Clothes', { none: 0, vest: 20, stripes: 25, dots: 25, sweater: 30, hero: 40 }],
  dye: ['Fur dye', { none: 0, '#f29ac2': 25, '#ef6a5b': 25, '#f6a04c': 25, '#f7d560': 25, '#7fc97a': 25, '#55c0c4': 25, '#5c9ff0': 25, '#a583ea': 25, '#f3efe8': 30, '#4a4550': 30, rainbow: 80 }],
};
const ME_SHOP = { hat: { party: 15, beanie: 15, cowboy: 20, wizard: 35, tiara: 40 }, outfit: { sporty: 20, coat: 25 }, extra: { hearts: 10, whiskers: 15 }, back: { pack: 20, cape: 40, wings: 60 } };
const PAINT = ['#d9405a', '#f59f4a', '#ffd04f', '#6cb35c', '#3f8fd0', '#8f6cd8', '#f27fa9', '#fdf7ee', '#4a4458'];
const price = (who, part, v) => S.own[`${who}:${part}:${v}`] ? 0 : who === 'pal' ? PAL_SHOP[part][1][v] || 0 : ME_SHOP[part]?.[v] || 0;
function payFor(list) { for (const [who, part, v] of list) { S.fp -= price(who, part, v); S.own[`${who}:${part}:${v}`] = 1; } }
const priceTag = n => n ? `<em>${ico('friend')}${n}</em>` : '';
function dressUp(p) {
  let part = 'hat'; const w = { ...(p.wear || {}) }, r = MODELS.animal(p.kind), shots = MODELS.animal(p.kind), seen = {}; let run = 0;
  openSheet(`<h2>Dress up ${esc(p.name)}</h2><span class="tag fp">${ico('friend')}${S.fp}</span><div class="stand" id="stand"></div><div class="parts">${Object.entries(PAL_SHOP).map(([k, [l]]) => `<button data-p="${k}">${l}</button>`).join('')}</div><div class="opts" id="opts"></div><div class="opts sw" id="tint"></div><p class="fact" id="why"></p><div class="row"><button class="btn green" id="done">Save</button></div>`, true, () => { MODELS.dye(r, p.wear?.dye); draw(); }); sheet.classList.add('wide'); SNAP.show($('#stand'), r, .5);
  const list = () => Object.keys(PAL_SHOP).filter(k => w[k] && w[k] !== 'none' && price('pal', k, w[k])).map(k => ['pal', k, w[k]]);
  const wear = () => { MODELS.put(r, 'hat', w.hat, w.hatC || PAINT[0]); MODELS.put(r, 'neck', w.neck, w.neckC || PAINT[4]); MODELS.dress(r, w.coat, w.coatC || PAINT[4]); MODELS.dye(r, w.dye); };
  const ui = async () => {
    const mine = ++run, dye = part === 'dye', cur = w[part] || 'none'; sheet.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === part));
    $('#opts').className = 'opts' + (dye ? ' sw dyes' : ''); $('#opts').innerHTML = Object.keys(PAL_SHOP[part][1]).map(v => `<button data-v="${v}" aria-pressed="${cur === v}" aria-label="${WORDS[v] || (v[0] === '#' ? 'Dye ' + v : v)}" ${v[0] === '#' ? `style="background:${v}"` : v === 'rainbow' ? 'class="rain"' : ''}>${dye ? (v === 'none' ? '✕' : '') : `<span class="shot"></span>${WORDS[v]}`}${priceTag(price('pal', part, v))}</button>`).join('');
    const c = !dye && cur !== 'none' && !/crown|panda|bunny|flower|safari|wizard|cowboy|tiara|lei|medal/.test(cur); $('#tint').hidden = !c; if (c) $('#tint').innerHTML = PAINT.map((v, i) => `<button data-c="${v}" aria-label="Color ${i + 1}" aria-pressed="${(w[part + 'C'] || (part === 'hat' ? PAINT[0] : PAINT[4])) === v}" style="background:${v}"></button>`).join('');
    const sum = list().reduce((a, q) => a + price(...q), 0); $('#done').innerHTML = sum ? `Get it for ${ico('friend')}${sum}` : 'Save'; $('#done').disabled = sum > S.fp; $('#why').textContent = sum > S.fp ? `You need ${sum - S.fp} more friendship points. Feed, pet and play with your animals to earn them.` : '';
    if (!dye) for (const b of [...$('#opts').children]) { if (mine !== run || !b.isConnected) return; const v = b.dataset.v, k = part + v; if (!seen[k]) { MODELS.put(shots, 'hat', part === 'hat' ? v : 'none'); MODELS.put(shots, 'neck', part === 'neck' ? v : 'none', PAINT[4]); MODELS.dress(shots, part === 'coat' ? v : 'none', PAINT[4]); MODELS.pose(shots, 1); seen[k] = SNAP.copy(shots, .55, 150, part !== 'coat'); await wait(0); } if (b.isConnected) b.querySelector('.shot').replaceChildren(seen[k]); }
  };
  wear(); ui(); sheet.querySelector('.parts').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { part = b.dataset.p; snd.tap(); ui(); $('#opts').scrollLeft = 0; } };
  const choose = (k, v) => { w[k] = v; snd.tap(); wear(); const x = $('#opts').scrollLeft; ui(); $('#opts').scrollLeft = x; };
  $('#opts').onclick = e => { const b = e.target.closest('[data-v]'); if (b) choose(part, b.dataset.v); }; $('#tint').onclick = e => { const b = e.target.closest('[data-c]'); if (b) choose(part + 'C', b.dataset.c); };
  $('#done').onclick = () => { const l = list(); payFor(l); p.wear = w; save(); (l.length ? snd.yay : snd.tap)(); closeSheet(); WORLD.float(p, 'star', 8); };
}

// ---- Finding your way ----
function finder() {
  const row = a => `<h3>${AREAS[a].name}</h3><div class="find">${[0, 1, 2].map(j => { const i = a * PLOTS + j, all = S.pals.filter(p => p.plot === i); return all.length ? all.map(p => `<button data-id="${p.id}">${ART.animal(p.kind, moodOf(p))}<b>${esc(p.name)}</b><span>${needs(p).map(ico).join('') || ico('star')}</span></button>`).join('') : `<button data-i="${i}" class="empty"><b>+</b>Empty home</button>`; }).join('')}</div>`;
  openSheet(`<h2>Where to?</h2>${Array.from({ length: S.area + 1 }, (_, a) => row(a)).join('')}<div class="row">${AREAS[S.area + 1] ? `<button class="btn" id="tw">${ico('hammer')}The wall</button>` : ''}<button class="btn plain" id="th">The entrance</button>${S.staff.length ? '<button class="btn plain" id="jobs">Workers</button>' : ''}</div>`); sheet.classList.add('wide');
  const jump = f => { snd.jump(); closeSheet(true); f(); }; sheet.querySelectorAll('[data-id]').forEach(b => b.onclick = () => jump(() => visit(spotOf(S.pals.find(p => p.id === +b.dataset.id)), true))); sheet.querySelectorAll('[data-i]').forEach(b => b.onclick = () => jump(() => visit({ type: 'plot', i: +b.dataset.i }, true)));
  if ($('#tw')) $('#tw').onclick = () => jump(() => visit({ type: 'wall' }, true)); if ($('#jobs')) $('#jobs').onclick = () => { snd.tap(); rota(); }; $('#th').onclick = () => jump(() => WORLD.home());
}

// ---- Workers: hiring, today's jobs, and what they do ----
const pips = (n = 0, of) => n >= of ? `<span class="pro">${ico('star')}Expert</span>` : `<span class="pips" role="img" aria-label="${n} of ${of} days">${Array.from({ length: of }, (_, i) => `<u class="${i < n ? 'on' : ''}"></u>`).join('')}</span>`;
const crewCards = () => WORKERS.map((q, k) => { const w = S.staff.find(o => o.k === k), c = HIRE[S.staff.length]; return w ? `<button class="card own" data-w="${w.id}">${ART.worker(k)}${esc(w.name)}<span>See badges</span></button>` : `<div class="card">${ART.worker(k)}${q.name}<span>${q.about}</span><button class="btn" data-hire="${k}" ${S.coins < c ? 'disabled' : ''}>Hire ${coin(c)}</button></div>`; });
function hire(k) {
  const c = HIRE[S.staff.length]; if (S.coins < c || S.staff.some(w => w.k === k)) return; spend(c); const w = { id: k + 1, k, name: WORKERS[k].name, on: null, step: 0, days: 0, bond: {}, kinds: {} }; S.staff.push(w); save(); draw(); snd.yay();
  openSheet(`<div class="big pic">${ART.worker(k)}</div><h2>${esc(w.name)} works here now!</h2><p>${WORKERS[k].about}</p><p>${PAL_EXPERT} days with the same animal makes ${esc(w.name)} an expert on that animal. ${KIND_EXPERT} days with the same kind makes an expert on the whole kind, and your zoo gets room for one more.</p><button class="btn green" id="jobs">Choose today’s jobs</button>`, true, draw); $('#jobs').onclick = () => { snd.tap(); rota(); };
}
function rota() { // who looks after whom today
  const jobs = w => (w.on || []).map(id => S.pals.find(p => p.id === id)).filter(Boolean), started = w => w.step > 0;
  openSheet(`<h2>Today’s jobs</h2><p>Tap a worker, then choose up to ${JOBS} animals.</p><div class="rota">${S.staff.map(w => `<button data-w="${w.id}" ${started(w) ? 'disabled' : ''}>${ART.worker(w.k)}<b>${esc(w.name)}</b><span>${jobs(w).map(p => `<i>${ART.animal(p.kind, 'happy')}</i>${esc(p.name)}`).join(' ') || 'Resting'}</span>${started(w) ? '<small>Already busy</small>' : ''}</button>`).join('')}</div><div class="row"><button class="btn plain" id="mix">Choose for me</button><button class="btn green" id="done">Done</button></div>`, true, draw); sheet.classList.add('wide');
  sheet.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { snd.tap(); assign(S.staff.find(w => w.id === +b.dataset.w)); });
  $('#mix').onclick = () => { snd.jump(); const free = S.staff.filter(w => !started(w)); free.forEach(w => w.on = []); for (let i = 0; i < JOBS; i++) for (const w of free) { const p = shuffle(S.pals.filter(p => !minder(p))).sort((a, b) => cared(a) - cared(b) || kindExpert(w, a.kind) - kindExpert(w, b.kind) || (w.kinds[b.kind] || 0) - (w.kinds[a.kind] || 0))[0]; if (p) w.on.push(p.id); } save(); rota(); };
  $('#done').onclick = () => { S.staff.forEach(w => w.on ||= []); save(); snd.tap(); closeSheet(); };
}
function assign(w) {
  const on = new Set(w.on || []);
  openSheet(`<h2>${esc(w.name)}’s animals today</h2><p id="ok" role="status"></p><div class="find">${S.pals.map(p => { const o = minder(p); return `<button data-id="${p.id}" ${o && o !== w ? 'disabled' : ''}>${ART.animal(p.kind, 'happy')}<b>${esc(p.name)}</b>${o && o !== w ? `<small>With ${esc(o.name)}</small>` : pips(w.bond[p.id], PAL_EXPERT)}</button>`; }).join('')}</div><button class="btn green" id="done">Done</button>`, false); sheet.classList.add('wide');
  const ui = () => { sheet.querySelectorAll('[data-id]').forEach(b => b.setAttribute('aria-pressed', on.has(+b.dataset.id))); $('#ok').textContent = `${on.size} of ${JOBS} chosen`; };
  sheet.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { const id = +b.dataset.id; snd.tap(); if (!on.delete(id)) { if (on.size >= JOBS) on.delete([...on][0]); on.add(id); } ui(); }); $('#done').onclick = () => { snd.tap(); w.on = [...on]; save(); rota(); }; ui();
}
function badge(w, back) { // a worker's friends and badges
  const pals = S.pals.filter(p => w.bond[p.id]).sort((a, b) => w.bond[b.id] - w.bond[a.id]), kinds = ORDER.filter(k => w.kinds[k]).sort((a, b) => w.kinds[b] - w.kinds[a]);
  openSheet(`<div class="hero"><div class="doll">${ART.worker(w.k)}</div><div><label class="name" for="nm"><input id="nm" maxlength="12" autocomplete="off" aria-label="Name" value="${esc(w.name)}"></label><small>${WORKERS[w.k].about}</small></div></div>
    <h3>Animal friends</h3>${pals.length ? `<ul class="sum">${pals.map(p => `<li><i>${ART.animal(p.kind, 'happy')}</i>${esc(p.name)}<b>${pips(w.bond[p.id], PAL_EXPERT)}</b></li>`).join('')}</ul>` : `<p>${esc(w.name)} hasn’t spent a day with an animal yet.</p>`}
    ${kinds.length ? `<h3>Kinds of animals</h3><ul class="sum">${kinds.map(k => `<li><i>${ART.animal(k, 'happy')}</i>${KINDS[k].label}<b>${pips(w.kinds[k], KIND_EXPERT)}</b></li>`).join('')}</ul>` : ''}<p class="fact">Experts earn double coins when they care for an animal they know well.</p><button class="btn green" id="ok">${back ? 'Back' : 'Done'}</button>`, true, draw); nameBox(w); $('#ok').onclick = () => { snd.tap(); back ? back() : closeSheet(); };
}
function chore(w) { // One bit of care: food, water, then petting for each animal. Anything the player has already done is skipped.
  const p = S.pals.find(q => q.id === w.on[Math.floor(w.step / 3)]), f = ['food', 'water', 'love'][w.step % 3]; w.step++; if (!p || p[f]) return null;
  p[f] = true; const c = [FOOD_COINS, WATER_COINS, CUDDLE_COINS][['food', 'water', 'love'].indexOf(f)] * (palExpert(w, p) || kindExpert(w, p.kind) ? 2 : 1); earn(c); if (cared(p) && p.hearts < HEARTS) p.hearts++; return { p, c, icon: f === 'food' ? KINDS[p.kind].food : f === 'water' ? 'water' : 'heart' };
}
const working = w => w.on && w.step < w.on.length * 3, clock = {};
setInterval(() => { // workers get on with it while the player walks around
  if (playing || busy || !veil.hidden || document.hidden || !S.me || $('#night').classList.contains('on')) return;
  for (const w of S.staff) { if (!working(w) || !(WORLD.atWork?.(w.id) ?? true)) continue; if ((clock[w.id] = (clock[w.id] || 0) + 1) < 5) continue; clock[w.id] = 0; let d; while (working(w) && !(d = chore(w))); save(); if (d) { WORLD.help?.(w, d.p, d.icon); setTimeout(() => WORLD.float(d.p, 'coin', d.c), 700); } WORLD.sync(S, !!AREAS[S.area + 1], TAGS); hud(); if (here?.type === 'pal' && d?.p.id === here.id) nearby(here); break; }
}, 1000);
function endShifts() { // at night every worker finishes, and gets to know the animals better
  const news = []; for (const w of S.staff) { while (working(w)) chore(w); for (const id of w.on || []) { const p = S.pals.find(q => q.id === id); if (!p) continue; w.days++; const b = w.bond[id] = (w.bond[id] || 0) + 1, before = room(p.kind), k = w.kinds[p.kind] = (w.kinds[p.kind] || 0) + 1; if (b === PAL_EXPERT) news.push([w, `${esc(w.name)} is now an expert on ${esc(p.name)}!`]); if (k === KIND_EXPERT) news.push([w, `${esc(w.name)} is now ${an(p.kind)} expert!${room(p.kind) > before ? ` Your zoo has room for one more ${low(p.kind)}.` : ''}`]); } w.on = null; w.step = 0; } return news;
}

// ---- Pop-ups that explain the game, one page at a time ----
const HELP = {
  basics: () => [
    [ART.animal('panda', 'happy'), 'Look after your animals', 'Drag anywhere to walk, or tap a place to go there. Every day your animals need food, water and petting. Happy animals bring in visitors, and visitors leave coins.'],
    [ico('coin'), 'Make your zoo bigger', 'Win coins in the mini games. Spend them on animals and decorations, and on breaking the wall to open a new part of the zoo.'],
    [ico('friend'), 'Friendship points', 'Feed, pet and play with an animal to earn them. They buy hats, clothes and fur dye for your animals, and new outfits for you.']],
  crew: () => [
    [ART.worker(0), 'Hire workers', `Tap Shop, then Workers, and pay coins to hire someone. A worker feeds, waters and pets up to ${JOBS} animals a day.`],
    [ART.worker(3) + ART.animal('rabbit', 'happy'), 'You choose their jobs', 'Every morning, choose which animals each worker looks after. Give them a different animal each day to make lots of friends, or the same one to make best friends.'],
    [ART.worker(2) + ART.animal('panda', 'happy'), 'Animal experts', `${PAL_EXPERT} days with the same animal makes a worker an expert on that animal. ${KIND_EXPERT} days with the same kind, like pandas, makes them an expert on that kind. Experts earn double coins.`],
    [ART.animal('panda', 'happy') + ART.animal('panda', 'ok'), 'Room for more', `Each expert on a kind of animal makes room for one more of it, up to ${HERD} together. Buy it in the shop, under Animals. Tap a worker to see their badges.`]],
  players: () => [
    [S.me ? SNAP.person(S.me.look) : ico('star'), 'Everyone has their own zoo', 'Pick who’s playing when the game opens. To change players later, tap Me, then Switch player. Each player’s animals and coins stay separate.'],
    [ico('map'), 'Take your zoo with you', 'To play in a different app or on another device, tap Me, then Play somewhere else, and copy the link. Open that link in the new place and tap Bring it here. After that, keep playing in just one place.']],
};
function guide(list, after) {
  const pages = list.flatMap(k => HELP[k]()); let i = 0; if (list.includes('crew') && !S.seen) { S.seen = 1; save(); }
  const show = () => { const [pic, title, text] = pages[i], end = i === pages.length - 1; openSheet(`<div class="big tip">${pic}</div><h2>${title}</h2><p>${text}</p><small>${i + 1} of ${pages.length}</small><div class="row">${i ? '<button class="btn plain" id="prev">Back</button>' : ''}<button class="btn green" id="more">${end ? 'Got it' : 'Next'}</button></div>`, true, after || draw); if (i) $('#prev').onclick = () => { snd.tap(); i--; show(); }; $('#more').onclick = () => { snd.tap(); if (end) closeSheet(); else { i++; show(); } }; };
  show();
}

// ---- Shop ----
let tab = 'pals', target = null;
function shop(which, spot) {
  if (which) tab = which; target = spot ?? null; if (tab === 'crew' && !S.seen) return guide(['crew'], () => shop('crew'));
  const pals = () => ORDER.map(k => { const q = KINDS[k], n = herd(k).length, own = n > 0, more = own && n < room(k), lock = q.area > S.area, cost = own ? Math.max(EXTRA, q.cost) : q.cost; return `<div class="card ${own ? 'own' : ''} ${lock ? 'lock' : ''}">${ART.animal(k, own ? 'happy' : 'ok')}${q.label}${own ? `<span>${n > 1 ? `${n} in your zoo` : 'In your zoo'}</span>` : ''}${own && !more ? '' : lock ? `<span>Break the wall to ${AREAS[q.area].name}</span>` : `<button class="btn" data-pal="${k}" ${S.coins < cost ? 'disabled' : ''}>${own ? '+1 ' : ''}${coin(cost)}</button>`}</div>`; });
  const deco = () => Object.entries(DECOR).map(([k, [l, c, a]]) => { const lock = a > S.area, bag = S.bag[k] || 0; return `<div class="card ${lock ? 'lock' : ''}">${ART.decor(k)}${l}${lock ? `<span>Break the wall to ${AREAS[a].name}</span>` : `<button class="btn ${bag ? 'green' : ''}" data-deco="${k}" ${!bag && S.coins < c ? 'disabled' : ''}>${bag ? `Place (${bag} saved)` : coin(c)}</button>`}</div>`; });
  openSheet(`<h2>Shop</h2><div class="tabs"><button data-tab="pals" aria-pressed="${tab === 'pals'}">Animals</button><button data-tab="deco" aria-pressed="${tab === 'deco'}">Decorations</button><button data-tab="crew" aria-pressed="${tab === 'crew'}">Workers</button><span class="tag">${coin(S.coins)}</span></div>${tab === 'crew' ? `<p>Workers feed, water and pet up to ${JOBS} animals a day. You choose which ones.</p><div class="row">${S.staff.length ? '<button class="btn green" id="jobs">Today’s jobs</button>' : ''}<button class="btn plain" id="tips">How workers work</button></div>` : tab === 'pals' && S.staff.length ? `<p class="fact">When a worker becomes an expert on a kind of animal, there’s room for one more of it.</p>` : ''}<div class="shop">${(tab === 'pals' ? pals() : tab === 'deco' ? deco() : crewCards()).join('')}</div>`, true); sheet.classList.add('wide');
  sheet.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { snd.tap(); shop(b.dataset.tab); });
  if ($('#tips')) $('#tips').onclick = () => { snd.tap(); guide(['crew'], () => shop('crew')); };
  if ($('#jobs')) $('#jobs').onclick = () => { snd.tap(); rota(); }; sheet.querySelectorAll('[data-hire]').forEach(b => b.onclick = () => hire(+b.dataset.hire)); sheet.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { snd.tap(); badge(S.staff.find(w => w.id === +b.dataset.w), () => shop('crew')); });
  sheet.querySelectorAll('[data-pal]').forEach(b => b.onclick = () => buyPal(b.dataset.pal)); sheet.querySelectorAll('[data-deco]').forEach(b => b.onclick = () => buyDecor(b.dataset.deco));
}
function buyPal(k) {
  const q = KINDS[k], kin = herd(k), cost = kin.length ? Math.max(EXTRA, q.cost) : q.cost, plot = kin.length ? kin[0].plot : tab === 'pals' && target != null && !at(target) ? target : freePlot(); if (S.coins < cost || plot < 0 || kin.length && kin.length >= room(k)) return;
  const names = q.names.filter(n => !kin.some(p => p.name === n)); spend(cost); const p = { ...PAL, wear: {}, id: Math.max(0, ...S.pals.map(o => o.id)) + 1, kind: k, name: pick(names.length ? names : q.names), plot, hearts: 1 }; S.pals.push(p); save(); closeSheet(true); draw(); visit(spotOf(p), true); snd.yay();
  const full = species() === ORDER.length && !S.won; if (full) { S.won = true; save(); }
  setTimeout(() => { if (playing || !veil.hidden) return; openSheet(`<h2>${kin.length ? `Another ${low(k)}` : esc(an(k)[0].toUpperCase() + an(k).slice(1))} moved in!</h2><div class="big">${ART.animal(k, 'happy')}</div><label class="name" for="nm">Name <input id="nm" maxlength="12" autocomplete="off" value="${esc(p.name)}"></label><p>${q.fact}</p><button class="btn green" id="ok">${full ? 'Hooray!' : 'Say hello'}</button>`, false, draw); nameBox(p); $('#ok').onclick = () => { snd.tap(); closeSheet(); if (full) party(); }; }, 2600);
}
function buyDecor(k) {
  const spot = tab === 'deco' && target != null && !S.decor[target] ? target : freeSpot();
  if (spot < 0) { snd.no(); openSheet('<h2>No free spots</h2><p>Every decoration spot is full. Walk up to a decoration to put it away, or break the next wall for more room.</p><button class="btn" data-close>Okay</button>'); return; }
  if (S.bag[k]) { if (!--S.bag[k]) delete S.bag[k]; } else { if (S.coins < DECOR[k][1]) return; spend(DECOR[k][1]); }
  S.decor[spot] = k; save(); closeSheet(true); visit({ type: 'spot', i: spot }, true); draw(); snd.yay(); setTimeout(() => burst(innerWidth / 2, innerHeight * .4, 'star', 9, 110), 350);
}
function decorSheet(i) {
  const k = S.decor[i]; openSheet(`<div class="big deco">${ART.decor(k)}</div><h2>${DECOR[k][0]}</h2><p>Visitors love decorations. This one earns ${DECOR_PAY} coins a day.</p><div class="row"><button class="btn green" data-close>Keep it here</button><button class="btn plain" id="away">Put it away</button></div>`);
  $('#away').onclick = () => { delete S.decor[i]; S.bag[k] = (S.bag[k] || 0) + 1; save(); closeSheet(true); draw(); snd.tap(); };
}
function party() {
  for (let i = 0; i < 6; i++) setTimeout(() => { burst(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .4), ['coin', 'heart', 'star'][i % 3], 12, 190); snd.yay(); }, i * 420);
  openSheet(`<div class="big">${SNAP.person(S.me.look)}</div><h2>You did it, ${esc(S.me.name)}!</h2><p>All ${ORDER.length} animals live in ${esc(S.zoo)}, and it took you ${S.day} days. Keep them happy, decorate, and beat your best scores!</p><button class="btn" data-close>See my zoo</button>`);
}

// ---- The wall ----
let swinging = false;
function wallPanel() {
  const c = AREAS[S.area + 1].hit, next = ORDER.filter(k => KINDS[k].area === S.area + 1);
  panel.innerHTML = `<b class="who">Behind this wall: ${AREAS[S.area + 1].name}</b><div class="next">${next.map(k => ART.animal(k, 'ok')).join('')}</div><button id="wallBtn" class="btn" aria-label="Hit the wall for ${c} coins. ${WALL_HITS - S.hits} hits to go.">${ico('hammer')}Hit the wall ${coin(c)}</button><span class="pipes">${Array.from({ length: WALL_HITS }, (_, i) => `<u class="${i < S.hits ? 'hit' : ''}"></u>`).join('')}</span>`;
  $('#wallBtn').onclick = hitWall;
}
async function hitWall() {
  const c = AREAS[S.area + 1]?.hit, b = $('#wallBtn'); if (swinging || !c) return;
  if (S.coins < c) { snd.no(); b.animate([{ translate: 0 }, { translate: '-7px' }, { translate: '7px' }, { translate: 0 }], 260); b.textContent = `You need ${c - S.coins} more coins`; setTimeout(() => here?.type === 'wall' && nearby(here), 1800); return; }
  swinging = true; spend(c); const a = S.area; S.hits++; const down = S.hits >= WALL_HITS; if (down) { S.area++; S.hits = 0; } save(); b.disabled = true; $('#coins').textContent = S.coins;
  const x = innerWidth / 2, y = innerHeight * .36, h = document.createElement('div'); h.className = 'bit'; h.style.cssText = `left:${x - 20}px;top:${y - 60}px;width:130px;height:130px;transform-origin:70% 90%`; h.innerHTML = ART.item('hammer', 'style="width:130px;height:130px"'); topFx.append(h);
  h.animate([{ transform: 'rotate(50deg)' }, { transform: 'rotate(70deg)', offset: .5 }, { transform: 'rotate(-40deg)' }], { duration: 480, easing: 'ease-in' }); await wait(470);
  snd.smash(); WORLD.smash(a, down ? WALL_HITS : S.hits, down); await wait(300); h.remove(); swinging = false; draw();
  if (down) {
    await wait(900); snd.yay(); WORLD.cheer(); const got = ORDER.filter(k => KINDS[k].area === S.area); await wait(700); if (playing || !veil.hidden) return;
    openSheet(`<h2>Welcome to ${AREAS[S.area].name}!</h2><div class="trio">${got.map(k => ART.animal(k, 'happy')).join('')}</div><p>Your zoo is bigger. You have ${PLOTS} new homes, ${SPOTS} new decoration spots and new things in the shop.</p><div class="row"><button class="btn" id="go">Open the shop</button><button class="btn plain" data-close>Look around</button></div>`); $('#go').onclick = () => shop('pals');
  }
}

// ---- Days ----
function askNext() {
  const left = S.pals.filter(p => !cared(p) && !minder(p)); if (!left.length) return nextDay();
  openSheet(`<div class="big">${ART.animal(left[0].kind, 'ok')}</div><h2>${left.length > 1 ? `${left.length} animals still need you` : `${esc(left[0].name)} still needs you`}</h2><p>Animals that miss food, water or petting don’t earn visitor coins today, and they lose a heart if they got nothing at all.</p><div class="row"><button class="btn green" id="stay">Take care of ${esc(left[0].name)}</button>${S.staff.some(w => !w.step && (w.on?.length || 0) < JOBS) ? '<button class="btn plain" id="jobs">Ask a worker</button>' : ''}<button class="btn plain" id="skip">Next day anyway</button></div>`); if ($('#jobs')) $('#jobs').onclick = () => { snd.tap(); rota(); };
  $('#stay').onclick = () => { closeSheet(true); visit(spotOf(left[0]), true); }; $('#skip').onclick = () => { closeSheet(true); nextDay(); };
}
async function nextDay() {
  const n = $('#night'); if (n.classList.contains('on')) return;
  const news = endShifts(), happy = S.pals.filter(cared), animals = happy.reduce((a, p) => a + p.hearts * HEART_PAY, 0), decor = happy.length ? Object.keys(S.decor).length * DECOR_PAY : 0, total = animals + decor;
  S.pals.forEach(p => { if (!p.food && !p.water && !p.love) p.hearts = Math.max(0, p.hearts - 1); p.food = p.water = p.love = false; p.pets = p.plays = 0; }); S.day++; earn(total); save();
  n.innerHTML = ART.item('moon') + 'Good night, animals'; n.classList.add('on'); [523, 440, 349].forEach((f, i) => tone(f, .5, 'sine', .1, i * .35)); await wait(1700); draw(); n.classList.remove('on'); await wait(500); if (playing || !veil.hidden) return;
  openSheet(`<h2>Good morning! Day ${S.day}</h2><div class="trio">${(happy.length ? happy : S.pals).slice(0, 3).map(p => ART.animal(p.kind, happy.length ? 'happy' : 'ok')).join('')}</div><p>${total ? `Visitors loved your zoo and left you ${total} coins.` : 'No visitor coins yesterday. Give your animals food, water and petting to make them happy.'}</p>${total ? `<ul class="sum"><li>${ico('heart')}Happy animals<b>${animals}</b></li><li>${ico('star')}Decorations<b>${decor}</b></li></ul>` : ''}${news.map(([w, t]) => `<div class="news">${ART.worker(w.k)}<span>${t}</span></div>`).join('')}${S.staff.length ? '<button class="btn green" id="jobs">Choose today’s jobs</button>' : '<button class="btn" data-close>Start the day</button>'}`); if (news.length) snd.yay(); else if (total) snd.coin(); if ($('#jobs')) $('#jobs').onclick = () => { snd.tap(); rota(); };
}

// ---- Your character ----
const newLook = () => { const L = ART.LOOK; return { skin: L.skin[1], hair: 'pony', hairColor: L.hairColor[2], eyes: L.eyes[0], outfit: 'keeper', color: L.color[0], hat: 'safari', extra: 'none', back: 'none' }; };
const PARTS = [['hair', 'Hair'], ['hairColor', 'Hair color'], ['skin', 'Skin'], ['eyes', 'Eyes'], ['outfit', 'Clothes'], ['color', 'Color'], ['hat', 'Hat'], ['extra', 'Face'], ['back', 'Back']];
const WORDS = { short: 'Short', bob: 'Bob', long: 'Long', pony: 'Ponytail', pigtails: 'Pigtails', buns: 'Buns', curly: 'Curly', braids: 'Braids', spiky: 'Spiky', tee: 'T-shirt', overalls: 'Overalls', dress: 'Dress', hoodie: 'Hoodie', keeper: 'Zookeeper', coat: 'Coat', sporty: 'Sporty', none: 'None', safari: 'Safari', bow: 'Bow', cap: 'Cap', crown: 'Crown', flower: 'Flowers', panda: 'Panda ears', bunny: 'Bunny ears', party: 'Party', cowboy: 'Cowboy', beanie: 'Beanie', wizard: 'Wizard', tiara: 'Tiara', glasses: 'Glasses', freckles: 'Freckles', shades: 'Sunglasses', star: 'Star', hearts: 'Hearts', whiskers: 'Whiskers', pack: 'Backpack', cape: 'Cape', wings: 'Wings', collar: 'Collar', bandana: 'Bandana', scarf: 'Scarf', bowtie: 'Bow tie', lei: 'Flowers', medal: 'Medal', vest: 'Vest', sweater: 'Sweater', stripes: 'Stripes', hero: 'Hero suit', dots: 'Dots', rainbow: 'Rainbow' };
function who() { // everyone who has a zoo here
  openSheet(`<h2>Who’s playing?</h2><div class="ppl">${players().map(z => `<button data-z="${esc(z.pid)}"><span class="doll">${z.me ? SNAP.person(z.me.look) : ico('star')}</span><b>${esc(z.me?.name || 'Zookeeper')}</b><small>${esc(z.zoo)}</small><small>Day ${z.day}, ${z.pals.length} animal${z.pals.length > 1 ? 's' : ''}</small></button>`).join('')}<button id="newbie"><span class="doll plus">+</span><b>New player</b><small>Start a new zoo</small></button></div><button class="link" id="bring">Bring a zoo here</button>`, false); choosing = true; $('#bring').onclick = () => { snd.tap(); bring(); };
  sheet.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { snd.tap(); swap(zoos[b.dataset.z]); }); $('#newbie').onclick = () => { snd.tap(); swap(fresh()); };
}
// ---- Carrying a zoo to another place: the whole zoo fits in the end of a link, which is never sent to the website ----
const SITE = location.hostname.endsWith('github.io') ? location.origin + location.pathname : 'https://massart.github.io/animal-zoo/';
const through = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
async function pack(z) {
  let b = new TextEncoder().encode(JSON.stringify(z)), t = 'j'; try { b = await through(b, new CompressionStream('deflate-raw')); t = 'z'; } catch {}
  return t + btoa(Array.from(b, c => String.fromCharCode(c)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function unpack(text) {
  try {
    const m = /(?:^|zoo=)([zj])([\w-]{40,20000})\s*$/.exec(text.trim()); let b = Uint8Array.from(atob(m[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    if (m[1] === 'z') b = await through(b, new DecompressionStream('deflate-raw')); return clean(check(JSON.parse(new TextDecoder().decode(b))));
  } catch { return null; }
}
function clean(z) { // A link can come from anyone, so only what the game knows is let in.
  const f = fresh(), num = (v, d = 0) => Number.isFinite(+v) ? Math.max(0, Math.min(1e7, Math.round(+v))) : d, text = (v, n, d) => String(v || d).slice(0, n), word = v => /^#?\w{1,20}$/.test(v), some = (o, ok) => Object.fromEntries(Object.entries(o || {}).filter(ok)), base = newLook();
  for (const k of ['run', 'n', 'day', 'coins', 'fp', 'area', 'hits']) f[k] = num(z[k], f[k]);
  f.pid = /^\w{1,24}$/.test(z.pid) ? z.pid : newId(); f.born = Date.now(); f.zoo = text(z.zoo, 16, 'My Zoo'); f.mute = !!z.mute; f.won = !!z.won; if (z.seen) f.seen = 1;
  f.me = z.me && { name: text(z.me.name, 12, 'Zookeeper'), look: Object.fromEntries(PARTS.map(([k]) => [k, ART.LOOK[k].includes(z.me.look?.[k]) ? z.me.look[k] : base[k]])) };
  f.pals = z.pals.map((p, i) => ({ ...PAL, id: num(p.id, i + 1), kind: p.kind, name: text(p.name, 12, 'Mochi'), plot: num(p.plot, i), hearts: Math.min(HEARTS, num(p.hearts)), food: !!p.food, water: !!p.water, love: !!p.love, pets: num(p.pets), plays: num(p.plays), bond: num(p.bond), wear: some(p.wear, ([k, v]) => word(k) && word(v)) }));
  f.known = (z.known || []).filter(k => KINDS[k]); f.own = Object.fromEntries(Object.keys(z.own || {}).filter(k => /^\w+:\w+:#?\w+$/.test(k)).map(k => [k, 1]));
  f.decor = some(z.decor, ([k, v]) => /^\d+$/.test(k) && DECOR[v]); f.bag = Object.fromEntries(Object.entries(z.bag).filter(([k]) => DECOR[k]).map(([k, v]) => [k, num(v, 1)]));
  const count = (o, ok) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => ok(k)).map(([k, v]) => [k, num(v)])), has = id => f.pals.some(p => p.id === id);
  f.staff = (Array.isArray(z.staff) ? z.staff : []).filter((w, i, a) => WORKERS[w?.k] && a.findIndex(o => o?.k === w.k) === i).map(w => ({ id: w.k + 1, k: +w.k, name: text(w.name, 12, WORKERS[w.k].name), on: Array.isArray(w.on) ? w.on.map(Number).filter(has).slice(0, JOBS) : null, step: Math.min(JOBS * 3, num(w.step)), days: num(w.days), bond: count(w.bond, k => has(+k)), kinds: count(w.kinds, k => KINDS[k]) }));
  for (const k in f.st) if (k !== 'best') f.st[k] = num(z.st[k]); f.st.best = Object.fromEntries(Object.entries(z.st.best || {}).filter(([k]) => /^\w+$/.test(k)).map(([k, v]) => [k, num(v)])); return f;
}
async function carry() {
  const link = SITE + '#zoo=' + await pack(S);
  openSheet(`<h2>Play somewhere else</h2><p>This link has a copy of ${esc(S.me.name)}’s zoo in it. Copy it, then paste it into the browser where you want to play.</p><textarea id="zl" readonly rows="3" aria-label="Link with your zoo">${link}</textarea><button class="btn green" id="cp">Copy the link</button><p class="fact" id="ok" role="status"></p><p class="fact">The zoo stays here too. After that, each copy goes its own way, so keep playing in one place.</p>`, true, draw);
  const box = $('#zl'); box.onclick = () => box.select();
  $('#cp').onclick = async () => { snd.tap(); let ok = true; try { await navigator.clipboard.writeText(link); } catch { box.focus(); box.select(); try { ok = document.execCommand('copy'); } catch { ok = false; } } if ($('#ok')) $('#ok').textContent = ok ? 'Copied! Now paste it into your browser’s address bar.' : 'Press and hold the link above, then choose Copy.'; };
}
const leave = () => players().length ? who() : maker(true);
function bring() {
  openSheet(`<h2>Bring a zoo here</h2><p>Where the zoo is now, tap Me, then Play somewhere else, then copy the link. Paste it here.</p><textarea id="zl" rows="3" aria-label="Paste the link here" placeholder="Paste the link here"></textarea><p class="fact" id="ok" role="status"></p><div class="row"><button class="btn plain" id="no">Back</button><button class="btn green" id="go">Next</button></div>`, false);
  $('#no').onclick = () => { snd.tap(); leave(); }; $('#go').onclick = async () => { snd.tap(); const z = await unpack($('#zl').value); if (z) arrive(z); else if ($('#ok')) $('#ok').textContent = 'That link doesn’t have a whole zoo in it. Copy it again and paste all of it.'; };
}
function arrive(z) { // Nothing is replaced unless the player says so.
  let old = zoos[z.pid]; if (old && old.me?.name !== z.me?.name) { z.pid = newId(); old = null; } old ||= players().find(q => sameZoo(q, z)) || null;
  const line = q => `Day ${q.day}, ${q.pals.length} animal${q.pals.length > 1 ? 's' : ''}, ${q.coins} coins`, name = esc(z.me?.name || 'Zookeeper');
  const go = q => { q.n++; keep(q); dirty.add(q.pid); swap(q); pushCloud(); };
  openSheet(`<div class="doll">${z.me ? SNAP.person(z.me.look) : ico('star')}</div><h2>${old ? `${name} is already here` : `Bring ${name}’s zoo here?`}</h2>${old ? `<p>In the link: ${line(z)}.<br>Already here: ${line(old)}.</p><p>Which one do you want to keep?</p>` : `<p>${line(z)}.${players().length ? ' The other players here keep their own zoos.' : ''}</p>`}<div class="row"><button class="btn plain" id="no">${old ? 'Keep the one here' : 'Not now'}</button><button class="btn green" id="go">${old ? 'Use the one in the link' : 'Bring it here'}</button></div>`, false);
  $('#no').onclick = () => { snd.tap(); old ? swap(old) : leave(); }; $('#go').onclick = () => { if (zoos[z.pid] !== (old?.pid === z.pid ? old : undefined)) return arrive(z); snd.yay(); if (old) { z.pid = old.pid; z.born = old.born; z.from = old.from; if (!ahead(z, old)) { z.run = old.run; z.n = old.n + 1; } } go(z); };
}
async function fromLink() {
  if (!/zoo=/.test(location.hash)) return false; const z = await unpack(location.hash); try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  if (z) { if (playing) { playing.stop(); playing = null; $('#game').hidden = true; $('#game').innerHTML = ''; } arrive(z); } else openSheet('<h2>That link didn’t work</h2><p>Part of the zoo is missing from the link. Copy it again and paste all of it.</p><button class="btn" data-close>Okay</button>', false, leave); return true;
}
addEventListener('hashchange', fromLink);

function swap(z) { S = z; if (z.pid) try { localStorage.setItem(LAST, z.pid); } catch {} here = null; closeSheet(true); WORLD.reset(); WORLD.home(); draw(); if (!S.me) maker(true); else if (!S.seen) guide(['crew', 'players']); } // someone who played before workers existed sees what's new, once
function maker(first) {
  let part = 'hair', run = 0, doll = null; const look = { back: 'none', ...(S.me?.look || newLook()) }, shots = {};
  openSheet(`<h2>${first ? 'Make your zookeeper' : 'Change my look'}</h2>${first ? '' : `<span class="tag fp">${ico('friend')}${S.fp}</span>`}<div class="stand" id="stand"></div><label class="name" for="who">Name <input id="who" maxlength="12" autocomplete="off" placeholder="Your name" value="${esc(S.me?.name || '')}"></label>${first ? `<label class="name" for="zn">Zoo <input id="zn" maxlength="16" autocomplete="off" value="${esc(S.zoo)}"></label>` : ''}<div class="parts">${PARTS.filter(([k]) => !first || k !== 'back').map(([k, l]) => `<button data-p="${k}">${l}</button>`).join('')}</div><div class="opts" id="opts"></div><p class="fact" id="why"></p><div class="row">${first && players().length ? '<button class="btn plain" id="back">Back</button>' : ''}<button class="btn plain" id="mixup">Surprise me</button><button class="btn green" id="done">${first ? 'Start' : 'Save'}</button></div>${first && !players().length ? '<button class="link" id="bring">I already have a zoo</button>' : ''}`, !first); sheet.classList.add('wide');
  const list = () => Object.keys(ME_SHOP).filter(k => price('me', k, look[k])).map(k => ['me', k, look[k]]), open = k => ART.LOOK[k].filter(v => !first || !price('me', k, v));
  const dress = () => { const old = doll; doll = MODELS.person(look, 84); doll.person = true; SNAP.show($('#stand'), doll, .3); if (old && old.key !== doll.key) MODELS.drop(old.key); };
  const ui = async () => {
    const mine = ++run, sw = /skin|Color|color|eyes/.test(part); sheet.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === part));
    $('#opts').className = 'opts ' + (sw ? 'sw' : ''); $('#opts').innerHTML = open(part).map((v, i) => `<button data-v="${v}" aria-pressed="${look[part] === v}" aria-label="${sw ? PARTS.find(q => q[0] === part)[1] + ' ' + (i + 1) : WORDS[v]}" ${sw ? `style="background:${v}"` : ''}>${sw ? '' : `<span class="shot"></span>${WORDS[v]}${priceTag(price('me', part, v))}`}</button>`).join('');
    const sum = list().reduce((a, q) => a + price(...q), 0); if (!first) { $('#done').innerHTML = sum ? `Get it for ${ico('friend')}${sum}` : 'Save'; $('#done').disabled = sum > S.fp; $('#why').textContent = sum > S.fp ? `You need ${sum - S.fp} more friendship points. Feed, pet and play with your animals to earn them.` : ''; }
    if (!sw) for (const b of [...$('#opts').children]) { await wait(0); if (mine !== run || !b.isConnected) return; const q = { ...look, [part]: b.dataset.v }, k = JSON.stringify(q); if (!shots[k]) { const m = MODELS.person(q, 50); m.person = true; MODELS.pose(m, 1); shots[k] = SNAP.copy(m, part === 'back' ? 2.5 : .3, 130, /hair|hat|extra/.test(part)); if (part === 'hair' || part === 'outfit') MODELS.drop(m.key); } b.querySelector('.shot').replaceChildren(shots[k]); }
  };
  dress(); ui(); sheet.querySelector('.parts').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { part = b.dataset.p; snd.tap(); ui(); $('#opts').scrollLeft = 0; } };
  $('#opts').onclick = e => { const b = e.target.closest('[data-v]'); if (b) { look[part] = b.dataset.v; snd.tap(); dress(); const x = $('#opts').scrollLeft; ui(); $('#opts').scrollLeft = x; } };
  if ($('#bring')) $('#bring').onclick = () => { snd.tap(); bring(); };
  if ($('#back')) $('#back').onclick = () => { snd.tap(); S = zoos[S.pid] || players()[0]; WORLD.reset(); WORLD.home(); draw(); who(); };
  $('#mixup').onclick = () => { for (const [k] of PARTS) look[k] = pick(ART.LOOK[k].filter(v => !price('me', k, v))); snd.jump(); dress(); ui(); };
  $('#done').onclick = () => {
    const l = list(); payFor(l); S.me = { name: $('#who').value.trim() || S.me?.name || 'Zookeeper', look }; if (first) S.zoo = $('#zn').value.trim() || 'My Zoo'; save(); closeSheet(true); draw(); snd.yay(); WORLD.cheer();
    if (first) openSheet(`<div class="big">${ART.animal(S.pals[0].kind, 'happy')}</div><h2>Hi, ${esc(S.me.name)}!</h2><p>${S.pals.length > 1 ? 'Your animals moved into their new homes.' : 'Your first animal is a panda.'} Drag anywhere to walk around your zoo, or tap a place to go there. Walk up to an animal to feed it, pet it and play with it.</p><button class="btn" id="meet">Walk to ${esc(S.pals[0].name)}</button>`, false), $('#meet').onclick = () => { closeSheet(true); visit(spotOf(S.pals[0])); };
    else profile();
  };
}
function profile() {
  const t = S.st, rank = [...RANKS].reverse().find(r => t.earned >= r[0]), up = RANKS[RANKS.indexOf(rank) + 1], hearts = S.pals.reduce((a, p) => a + p.hearts, 0), best = GAMES.map(g => [g, [3, 2, 1, 0].find(l => t.best[g.id + l] != null)]).filter(b => b[1] != null);
  const row = [['Kinds of animals', `${species()} of ${ORDER.length}`], ['Animals', S.pals.length], ['Workers', S.staff.length], ['Coins now', S.coins], ['Coins earned', t.earned], ['Animal hearts', `${hearts} of ${S.pals.length * HEARTS}`], ['Walls broken', `${S.area} of ${AREAS.length - 1}`], ['Decorations', Object.keys(S.decor).length], ['Days', S.day], ['Games played', t.games], ['Meals and drinks', t.fed], ['Times petted', t.cuddles], ['Ball games', t.plays], ['Friendship points', t.friend]];
  openSheet(`<div class="hero"><div class="doll">${SNAP.person(S.me.look)}</div><div><h2>${esc(S.me.name)}</h2><b>${rank[1]}</b>${up ? `<div class="bar"><u style="width:${Math.round((t.earned - rank[0]) / (up[0] - rank[0]) * 100)}%"></u></div><small>${up[0] - t.earned} more coins to become ${up[1]}</small>` : '<small>That’s the highest rank!</small>'}<button class="btn" id="look">Change my look</button></div></div>
    <dl class="stats">${row.map(([l, v]) => `<div><dd>${v}</dd><dt>${l}</dt></div>`).join('')}</dl><h3>Best scores</h3>${best.length ? `<ul class="sum">${best.map(([g, l]) => `<li>${g.name}, ${LEVELS[l]}<b>${t.best[g.id + l]}</b></li>`).join('')}</ul>` : '<p>Play a mini game to set a score.</p>'}<label class="name" for="zn">Zoo name <input id="zn" maxlength="16" autocomplete="off" value="${esc(S.zoo)}"></label><div class="row"><button class="btn plain" id="switch">Switch player</button><button class="btn plain" id="carry">Play somewhere else</button><button class="btn plain" id="tips">How to play</button></div><button class="link" id="again">Start my zoo over</button>`, true, draw); sheet.classList.add('wide');
  $('#look').onclick = () => { snd.tap(); maker(false); }; $('#zn').oninput = e => { S.zoo = e.target.value.trim() || 'My Zoo'; save(); };
  $('#tips').onclick = () => { snd.tap(); guide(['basics', 'crew', 'players'], profile); }; $('#carry').onclick = () => { snd.tap(); carry(); }; $('#switch').onclick = () => { snd.tap(); who(); };
  $('#again').onclick = () => { openSheet(`<h2>Start over?</h2><p>This clears ${esc(S.me.name)}’s animals, coins and zoo. It can’t be undone. If someone else wants to play, choose Switch player instead.</p><div class="row"><button class="btn green" data-close>Keep my zoo</button><button class="btn plain" id="wipe">Start over</button></div>`, true, draw); $('#wipe').onclick = () => { S = { ...fresh(), run: S.run + 1, mute: S.mute, pid: S.pid, born: S.born, from: S.from }; closeSheet(true); WORLD.reset(); WORLD.home(); draw(); maker(true); }; };
}

// ---- Mini games: eight games, four levels each ----
const LEVELS = ['Easy', 'Medium', 'Hard', 'Expert'], TIMES = [1, 1.5, 2, 3];
let playing = null, lastLevel = {};
const palKind = () => pick(S.pals).kind;
const GAMES = [
  { id: 'flap', name: 'Parrot flight', how: 'Tap to flap your wings. Fly through the gaps!', art: () => ART.animal('bird', 'happy'), bg: '#cfe8fb', run: parrotFlight },
  { id: 'catch', name: 'Coin catch', how: 'Slide to catch coins. Watch out for rocks!', art: () => ART.item('coin'), bg: '#cfeaf5', run: coinCatch },
  { id: 'hop', name: 'Cloud hop', how: 'Bounce up the clouds and grab the coins.', art: () => ART.animal('penguin', 'happy'), bg: '#e3d3fb', run: cloudHop },
  { id: 'dash', name: 'Jungle dash', how: 'Tap to jump over logs. Tap again in the air to jump higher!', art: () => ART.animal('zebra', 'happy'), bg: '#d3efc3', run: jungleDash },
  { id: 'pairs', name: 'Animal pairs', how: 'Flip the cards and find the matching friends.', art: () => ART.animal('monkey', 'happy'), bg: '#ffd5c4', run: pairs },
  { id: 'band', name: 'Animal band', how: 'Watch who sings, then copy the song.', art: () => ART.animal('lion', 'happy'), bg: '#fff0b8', run: band },
  { id: 'lunch', name: 'Lunch rush', how: 'Pick the right food before time runs out.', art: () => ART.item('carrot'), bg: '#ffe0b8', run: lunch },
  { id: 'peek', name: 'Peekaboo', how: 'Tap animals when they pop up. Don’t touch the cactus!', art: () => ART.animal('rabbit', 'happy'), bg: '#d8efb8', run: peek },
];
function menu() {
  openSheet(`<h2>Win some coins</h2><div class="pick">${GAMES.map(g => `<button data-g="${g.id}"><span class="pic" style="background:${g.bg}">${g.art()}</span><b>${g.name}</b></button>`).join('')}</div>`); sheet.classList.add('wide');
  sheet.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { snd.tap(); levels(GAMES.find(g => g.id === b.dataset.g)); });
}
function levels(g) {
  openSheet(`<div class="big pic" style="background:${g.bg}">${g.art()}</div><h2>${g.name}</h2><p>${g.how}</p><div class="lv">${LEVELS.map((l, i) => `<button data-l="${i}"><b>${l}</b><span>${i ? `${String(TIMES[i]).replace('.5', '½')}× coins` : 'Normal coins'}</span><small>${S.st.best[g.id + i] != null ? 'Best ' + S.st.best[g.id + i] : 'Not played'}</small></button>`).join('')}</div><button class="btn plain" id="other">Other games</button>`);
  $('#other').onclick = () => { snd.tap(); menu(); }; sheet.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { snd.tap(); play(g, +b.dataset.l); });
}
function play(g, l) { closeSheet(true); $('#game').hidden = false; WORLD.run(false); g.run(l, score => finish(g, l, score)); }
function finish(g, l, score) {
  if (!playing) return; playing.stop(); playing = null; $('#game').hidden = true; $('#game').innerHTML = '';
  score = Math.max(0, Math.round(score)); const won = Math.round(score * TIMES[l]), key = g.id + l, old = S.st.best[key], record = score > 0 && (old == null || score > old);
  if (record) S.st.best[key] = score; S.st.games++; earn(won); save(); hud(); (won ? snd.yay : snd.no)();
  openSheet(`<div class="big">${ART.animal(palKind(), won ? 'happy' : 'ok')}</div><h2>${won ? `You won ${won} coins!` : 'Good try!'}</h2><p>${record && old != null ? `New best score: ${score}! ` : ''}${l && won ? `${LEVELS[l]} turned ${score} into ${won}. ` : ''}You have ${S.coins} coins now.</p><div class="row"><button class="btn" id="again">Play again</button>${l < 3 && score >= 15 ? `<button class="btn plain" id="up">Try ${LEVELS[l + 1]}</button>` : ''}<button class="btn green" data-close>Back to my zoo</button></div>`);
  $('#again').onclick = () => play(g, l); const u = $('#up'); if (u) u.onclick = () => play(g, l + 1);
}
const pics = {};
function pic(key, make) { if (!pics[key]) { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(make()); pics[key] = i; } return pics[key]; }
const itemPic = k => pic('i' + k, () => ART.item(k)), shots = {}, photo = src => shots[src] || (shots[src] = Object.assign(new Image(), { src }));
const palPic = (k, m) => ({ img: photo(ART.strip(k)), i: ART.cell(m), n: 4 }), flyer = i => ({ img: photo('sprites/flyer.webp'), i, n: 3 });
const cloudPic = () => pic('cloud', () => ART.svg(120, 70, ART.cloud(60, 48, 1)));
const put = (c, img, x, y, w, h = w) => { if (img.img) { const p = img.img, q = p.naturalWidth / img.n; if (p.complete && q) c.drawImage(p, img.i * q, 0, q, p.naturalHeight, x - w / 2, y - h / 2, w, h); } else if (img.complete && img.naturalWidth) c.drawImage(img, x - w / 2, y - h / 2, w, h); };

function arena(l, end, setup) {
  const g = $('#game'); g.innerHTML = `<canvas></canvas><div id="gh"><div class="tag">${ico('coin')}<b id="gc">0</b></div><div class="tag" id="gt"></div><div class="tag" id="gl" hidden></div><button class="x" aria-label="Stop playing">✕</button></div>`;
  const cv = g.querySelector('canvas'), c = cv.getContext('2d'), G = { w: 0, h: 0, px: null, coins: 0, t: 0, keys: {}, c, tap: null }; let raf, last = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); G.w = innerWidth; G.h = innerHeight; cv.width = G.w * d; cv.height = G.h * d; c.setTransform(d, 0, 0, d, 0, 0); };
  size(); const move = e => { G.px = e.clientX; }, press = e => { G.px = e.clientX; G.tap?.(); }, key = e => { const dn = e.type === 'keydown'; if (dn && !e.repeat && (e.key === ' ' || e.key === 'ArrowUp')) G.tap?.(); G.keys[e.key] = dn; };
  cv.addEventListener('pointerdown', press); cv.addEventListener('pointermove', move); addEventListener('resize', size); addEventListener('keydown', key); addEventListener('keyup', key);
  G.get = k => { G.coins = Math.max(0, G.coins + k); $('#gc').textContent = G.coins; if (k > 0) snd.coin(); }; G.time = s => { const t = Math.max(0, Math.ceil(s)) + 's'; if ($('#gt').textContent !== t) $('#gt').textContent = t; };
  G.lives = k => { $('#gl').hidden = false; $('#gl').innerHTML = ico('heart') + k; }; G.over = () => end(G.coins);
  const frame = setup(G); playing = { stop() { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('keydown', key); removeEventListener('keyup', key); } };
  g.querySelector('.x').onclick = G.over;
  const loop = n => { raf = requestAnimationFrame(loop); const dt = Math.min(.034, last ? (n - last) / 1000 : 0); last = n; G.t += dt; frame(dt); }; raf = requestAnimationFrame(loop);
}
function sky(G, a, b) { const g = G.c.createLinearGradient(0, 0, 0, G.h); g.addColorStop(0, a); g.addColorStop(1, b); G.c.fillStyle = g; G.c.fillRect(0, 0, G.w, G.h); }

function label(G, t) { const c = G.c; c.font = '800 28px Grandstander, sans-serif'; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = 7; c.strokeStyle = '#55353a'; c.fillStyle = '#fff'; c.strokeText(t, G.w / 2, G.h * .33); c.fillText(t, G.w / 2, G.h * .33); }

function coinCatch(l, end) {
  arena(l, end, G => {
    const kind = palKind(), LEN = 25, fast = [.36, .46, .58, .74][l], gap = [.62, .54, .46, .38][l], rocks = [.18, .27, .35, .42][l]; let x = G.w / 2, next = .3, things = [], dizzy = 0, joy = 0;
    ['coin', 'gem', 'rock'].forEach(itemPic); ['ok', 'happy', 'sick'].forEach(m => palPic(kind, m));
    return dt => {
      const c = G.c, size = Math.min(130, G.w * .3, G.h * .3), floor = G.h - 34, k = (G.keys.ArrowRight ? 1 : 0) - (G.keys.ArrowLeft ? 1 : 0); if (k) G.px = Math.max(0, Math.min(G.w, (G.px ?? x) + k * 620 * dt));
      if (G.px != null && dizzy <= 0) x += (G.px - x) * Math.min(1, dt * 14); x = Math.max(size / 2, Math.min(G.w - size / 2, x)); dizzy -= dt; joy -= dt;
      if ((next -= dt) < 0 && G.t < LEN - 1.3) { next = gap - G.t * .009; const r = Math.random(); things.push({ k: r < .07 ? 'gem' : r < .07 + rocks ? 'rock' : 'coin', x: 30 + Math.random() * (G.w - 60), y: -30, v: G.h * (fast + G.t * .009), a: Math.random() * 6 }); }
      sky(G, '#9fd3e6', '#fdf1dc'); put(c, cloudPic(), G.w * .22, G.h * .24, 150, 88); put(c, cloudPic(), G.w * .8, G.h * .36, 190, 110); hill(G);
      things = things.filter(o => {
        o.y += o.v * dt;
        if (Math.abs(o.x - x) < size * .46 && o.y > floor - size * .95 && o.y < floor - size * .1) { if (o.k === 'rock') { dizzy = .8; snd.no(); G.get(-2); } else { G.get(o.k === 'gem' ? 5 : 1); joy = .4; } return false; }
        c.save(); c.translate(o.x, o.y); if (o.k === 'rock') c.rotate(o.a + G.t * 2); put(c, itemPic(o.k), 0, 0, o.k === 'gem' ? 50 : 44); c.restore(); return o.y < G.h + 40;
      });
      c.save(); c.translate(x, floor); c.rotate(dizzy > 0 ? Math.sin(G.t * 30) * .12 : 0); put(c, palPic(kind, dizzy > 0 ? 'sick' : joy > 0 ? 'happy' : 'ok'), 0, -size * .5, size, size * 1.11); c.restore();
      if (G.t < 2.4) label(G, 'Slide to catch coins!'); G.time(LEN - G.t); if (G.t > LEN) G.over();
    };
  });
}
function hill(G) { const c = G.c; c.fillStyle = '#a9cf98'; c.beginPath(); c.ellipse(G.w * .3, G.h, G.w * .6, G.h * .2, 0, 0, 7); c.fill(); c.fillStyle = '#8cc078'; c.strokeStyle = '#55353a'; c.lineWidth = 3; c.beginPath(); c.ellipse(G.w * .55, G.h + 60, G.w, 120, 0, 0, 7); c.fill(); c.stroke(); }
function cloudHop(l, end) {
  arena(l, end, G => {
    const kind = palKind(), LEN = 40, W = () => Math.min(G.w, 520), X0 = () => (G.w - W()) / 2, UP = Math.min(900, 640 + G.h * .25), GR = 1500, rise = UP * UP / GR / 2, wide = [135, 116, 98, 84][l], drift = [0, .3, .55, .8][l], far = [.42, .5, .57, .63][l];
    let x = G.w / 2, y = 0, v = UP, cam = -G.h * .3, topY = 0, squash = 0; const P = [{ x: G.w / 2, y: -10, w: 180 }], C = [];
    ['ok', 'happy'].forEach(m => palPic(kind, m)); itemPic('coin'); itemPic('gem');
    const grow = () => { while (topY < cam + G.h * 1.6) { topY += rise * (far + Math.random() * .14); const px = X0() + wide / 2 + Math.random() * (W() - wide), move = Math.random() < drift ? 40 + l * 14 : 0, r = Math.random(); P.push({ x: px, x0: px, y: topY, w: wide, move }); if (r < .85) C.push({ x: px, y: topY + 62, k: r < .1 ? 'gem' : 'coin' }); } };
    return dt => {
      grow(); const c = G.c, size = 86, was = y, k = (G.keys.ArrowRight ? 1 : 0) - (G.keys.ArrowLeft ? 1 : 0);
      if (k) G.px = Math.max(X0(), Math.min(X0() + W(), (G.px ?? x) + k * 520 * dt)); if (G.px != null) x += (G.px - x) * Math.min(1, dt * 9); x = Math.max(X0() + 30, Math.min(X0() + W() - 30, x));
      v -= GR * dt; y += v * dt; squash = Math.max(0, squash - dt * 5);
      for (const p of P) { if (p.move) p.x = p.x0 + Math.sin(G.t * 1.5 + p.y) * p.move; if (v < 0 && was >= p.y && y <= p.y && Math.abs(x - p.x) < p.w / 2 + 16) { y = p.y; v = UP; squash = 1; snd.jump(); } }
      cam = Math.max(cam, y - G.h * .45); const sy = q => G.h - (q - cam);
      sky(G, '#b9a7e0', '#fde3d3'); c.fillStyle = '#ffffff40'; for (let i = 0; i < 24; i++) { c.beginPath(); c.arc((i * 137) % G.w, ((i * 211 + cam * .25) % G.h + G.h) % G.h, 2 + i % 3, 0, 7); c.fill(); }
      for (const p of P) { const q = sy(p.y); if (q < G.h + 60 && q > -60) put(c, cloudPic(), p.x, q + 8, p.w * 1.2, p.w * .7); }
      for (const o of C) { if (o.got) continue; const q = sy(o.y); if (q > G.h + 40 || q < -40) continue; if (Math.abs(o.x - x) < 52 && Math.abs(o.y - y - 45) < 62) { o.got = true; G.get(o.k === 'gem' ? 5 : 2); } else put(c, itemPic(o.k), o.x, q + Math.sin(G.t * 4 + o.x) * 4, 42); }
      c.save(); c.translate(x, sy(y)); c.scale(1 + squash * .16, 1 - squash * .2); put(c, palPic(kind, v > 0 ? 'happy' : 'ok'), 0, -size * .5, size, size * 1.11); c.restore();
      if (G.t < 2.4) label(G, 'Slide to steer!'); G.time(LEN - G.t); if (G.t > LEN || sy(y) > G.h + 110) G.over();
    };
  });
}
function jungleDash(l, end) {
  arena(l, end, G => {
    const kind = palKind(), LEN = 35, V = [250, 310, 375, 450][l], gapMin = [1.7, 1.4, 1.2, 1.02][l]; let y = 0, v = 0, jumps = 0, next = 1.6, hurt = 0, lives = 3, dist = 0, things = [];
    ['ok', 'happy', 'sick'].forEach(m => palPic(kind, m)); ['coin', 'gem', 'log', 'rock'].forEach(itemPic); G.lives(lives);
    G.tap = () => { if (jumps < 2) { v = jumps ? 560 : 640; jumps++; snd.jump(); } };
    return dt => {
      const c = G.c, size = 92, floor = G.h * .74, x = Math.min(G.w * .26, 260), sp = V * (1 + G.t * .008); dist += sp * dt;
      v -= 1700 * dt; y += v * dt; if (y <= 0) { y = 0; v = 0; jumps = 0; } hurt -= dt;
      if ((next -= dt) < 0 && G.t < LEN - 2) {
        next = gapMin + Math.random() * .8; const X = G.w + 50, two = l > 0 && Math.random() < .2 + l * .1; things.push({ k: Math.random() < .5 ? 'log' : 'rock', x: X, y: 20 }); if (two) things.push({ k: 'log', x: X + 46, y: 20 });
        const r = Math.random(); if (r < .7) for (let i = 0; i < 3; i++) things.push({ k: r < .08 && i === 1 ? 'gem' : 'coin', x: X - 44 + i * 44 + (two ? 23 : 0), y: 128 + (i === 1 ? 26 : 0) }); else for (let i = 0; i < 3; i++) things.push({ k: 'coin', x: X + 150 + i * 42, y: 36 });
      }
      sky(G, '#bfe8d2', '#fdf3d8'); for (const [d, col, r] of [[.15, '#a8d8b4', 150], [.35, '#86c496', 105]]) { c.fillStyle = col; for (let i = -1; i < G.w / (r * 1.5) + 2; i++) { const X = i * r * 1.5 - (dist * d) % (r * 1.5); c.beginPath(); c.arc(X, floor + 10, r, Math.PI, 0); c.fill(); } }
      c.fillStyle = '#8cc078'; c.fillRect(0, floor, G.w, G.h); c.fillStyle = '#f3dcae'; c.fillRect(0, floor + 10, G.w, 44); c.strokeStyle = '#55353a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, floor); c.lineTo(G.w, floor); c.stroke();
      c.strokeStyle = '#5b9a62'; c.lineWidth = 4; c.lineCap = 'round'; for (let i = 0; i < G.w / 90 + 2; i++) { const X = i * 90 - dist % 90, Y = floor + 80 + i * 53 % 60; c.beginPath(); c.moveTo(X, Y); c.lineTo(X - 5, Y - 13); c.moveTo(X + 6, Y); c.lineTo(X + 10, Y - 13); c.stroke(); }
      things = things.filter(o => {
        o.x -= sp * dt; const bad = o.k === 'log' || o.k === 'rock', dx = Math.abs(o.x - x), dy = Math.abs(o.y - (y + (bad ? 20 : 45)));
        if (!bad && dx < 46 && dy < 58) { G.get(o.k === 'gem' ? 5 : 1); return false; }
        if (bad && dx < 40 && y < 30 && hurt <= 0) { hurt = 1.4; G.lives(--lives); snd.no(); if (!lives) { setTimeout(() => playing && G.over(), 350); } }
        put(c, itemPic(o.k), o.x, floor - o.y + 6, bad ? 56 : 40); return o.x > -60;
      });
      if (hurt <= 0 || Math.sin(G.t * 40) > -.3) { const b = y ? 0 : Math.abs(Math.sin(dist / 34)) * 7; c.save(); c.translate(x, floor + 8 - y - b); c.rotate(y ? -.08 : Math.sin(dist / 34) * .05); put(c, palPic(kind, hurt > 0 ? 'sick' : y ? 'happy' : 'ok'), 0, -size * .5, size, size * 1.11); c.restore(); }
      if (G.t < 2.4) label(G, 'Tap to jump!'); G.time(LEN - G.t); if (G.t > LEN && lives) G.over();
    };
  });
}
function parrotFlight(l, end) {
  arena(l, end, G => {
    const LEN = 60, V = [165, 200, 235, 270][l], gap = () => G.h * [.36, .31, .27, .235][l], every = [2.35, 2.05, 1.85, 1.7][l], GRAV = 1250, UP = 400; let y = G.h * .42, v = 0, next = 1, lives = [3, 3, 2, 1][l], hurt = 0, dist = 0, flap = 0, began = false, hole = .45, things = []; const trees = [];
    [0, 1, 2].forEach(flyer); ['coin', 'gem'].forEach(itemPic); G.lives(lives); G.tap = () => { began = true; v = -UP; flap = .3; tone(480, .09, 'sine', .08, 0, 760); };
    const trunk = (c, x, y0, y1, up) => { // a bamboo pole with leaves at the open end
      const w = 58, g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#5f8c3a'); g.addColorStop(.35, '#a7cf6b'); g.addColorStop(1, '#4f7a30'); c.fillStyle = g; c.fillRect(x - w / 2, y0, w, y1 - y0); c.fillStyle = '#3f6428'; for (let q = up ? y1 - 34 : y0 + 34; q > y0 && q < y1; q += up ? -86 : 86) c.fillRect(x - w / 2 - 3, q, w + 6, 7); c.fillStyle = '#88b452'; const e = up ? y1 : y0; c.beginPath(); c.roundRect(x - w / 2 - 7, up ? e - 24 : e, w + 14, 24, 9); c.fill(); c.fillStyle = '#4f8f3a'; for (const s of [-1, 1]) { c.save(); c.translate(x + s * 34, up ? e - 42 : e + 42); c.rotate(s * .5 + (up ? 0 : Math.PI * .02)); c.beginPath(); c.ellipse(s * 16, 0, 24, 7, s * .5, 0, 7); c.fill(); c.restore(); }
    };
    return dt => {
      const c = G.c, x = Math.min(G.w * .3, 280), size = Math.min(104, G.h * .15), floor = G.h - 46; hurt -= dt; flap -= dt; const sp = V * (1 + Math.min(.35, G.t * .006)); dist += sp * dt;
      if (began) { v += GRAV * dt; y += v * dt; if ((next -= dt) < 0) { next = every; hole = Math.max(.24, Math.min(.68, hole + (Math.random() - .5) * [.3, .4, .48, .55][l])); const r = Math.random(); trees.push({ x: G.w + 60, h: hole, g: gap(), passed: false }); things.push({ k: r < .14 ? 'gem' : 'coin', x: G.w + 60, h: hole }); if (l < 3) things.push({ k: 'coin', x: G.w + 60 + sp * every * .5, h: (hole + .45) / 2 }); } } else { y = G.h * .42 + Math.sin(G.t * 3) * 10; G.t = Math.min(G.t, 1); }
      sky(G, '#86c4ea', '#f7f1dc'); put(c, cloudPic(), (G.w * .8 - dist * .12) % (G.w + 200) + (dist * .12 > G.w * .8 ? G.w + 100 : 0), G.h * .17, 160, 94); put(c, cloudPic(), G.w - (dist * .2) % (G.w + 220) + 60, G.h * .32, 200, 118); for (const [d, col, r] of [[.18, '#a9d6b4', 130], [.4, '#86c07f', 84]]) { c.fillStyle = col; for (let i = -1; i < G.w / (r * 1.4) + 2; i++) { c.beginPath(); c.arc(i * r * 1.4 - (dist * d) % (r * 1.4), floor + 16, r, Math.PI, 0); c.fill(); } }
      for (let i = trees.length - 1; i >= 0; i--) {
        const t = trees[i]; t.x -= sp * dt; const top = t.h * G.h - t.g / 2, low = top + t.g; trunk(c, t.x, -10, top, true); trunk(c, t.x, low, floor + 8, false); const bodyY = size * .2;
        if (Math.abs(t.x - x) < 29 + size * .27 && (y - bodyY < top || y + bodyY > low) && hurt <= 0) bump(); if (!t.passed && t.x < x) { t.passed = true; G.get(1); } if (t.x < -80) trees.splice(i, 1);
      }
      things = things.filter(o => { o.x -= sp * dt; const oy = o.h * G.h; if (Math.abs(o.x - x) < 44 && Math.abs(oy - y) < 50) { G.get(o.k === 'gem' ? 5 : 1); return false; } put(c, itemPic(o.k), o.x, oy + Math.sin(G.t * 4 + o.x * .01) * 4, 42); return o.x > -40; });
      c.fillStyle = '#7fb566'; c.fillRect(0, floor, G.w, 60); c.fillStyle = '#99cc7c'; c.fillRect(0, floor, G.w, 9); if (y > floor - size * .2) { y = floor - size * .2; if (hurt <= 0) bump(); v = -UP; } if (y < size * .3) { y = size * .3; v = Math.max(0, v); }
      if (hurt <= 0 || Math.sin(G.t * 38) > -.3) { c.save(); c.translate(x, y); c.rotate(Math.max(-.35, Math.min(.6, v / 900))); put(c, flyer(flap > .2 ? 0 : flap > .1 ? 1 : flap > 0 ? 2 : [1, 0, 1, 2][Math.floor(G.t * 8) % 4]), 0, 0, size * 1.45, size * 1.21); c.restore(); }
      if (!began) label(G, 'Tap to flap!'); G.time(LEN - (began ? G.t - 1 : 0)); if (began && G.t - 1 > LEN && lives) G.over();
    };
    function bump() { hurt = 1.5; lives--; G.lives(lives); snd.no(); if (lives <= 0) setTimeout(() => playing && G.over(), 350); }
  });
}
// Games made of buttons share a header, a timer and a coin counter.
function board(end, text, html) {
  const g = $('#game'); let coins = 0, off = false; const timers = [];
  g.innerHTML = `<div id="gh"><div class="tag">${ico('coin')}<b id="gc">0</b></div><div class="tag" id="gt">${text}</div><button class="x" aria-label="Stop playing">✕</button></div><div id="play">${html}</div>`;
  const B = { get: k => { coins = Math.max(0, coins + k); $('#gc').textContent = coins; if (k > 0) snd.coin(); }, say: t => { if (!off) $('#gt').textContent = t; }, over: () => end(coins), every: (f, ms) => timers.push(setInterval(f, ms)), get off() { return off; }, done: [] };
  playing = { stop() { off = true; timers.forEach(clearInterval); B.done.forEach(f => f()); } }; g.querySelector('.x').onclick = B.over; return B;
}
function pairs(l, end) {
  const N = [6, 8, 10, 12][l], show = [900, 800, 700, 600][l], deck = shuffle(shuffle(ORDER).slice(0, N).flatMap(k => [k, k])); let first = null, lock = false, left = N, tries = 0;
  const B = board(end, `Find ${N} pairs`, `<div id="mem">${deck.map((k, i) => `<button data-k="${k}" aria-label="Card ${i + 1}">${ART.animal(k, 'ok')}</button>`).join('')}</div>`), m = $('#mem');
  const fit = () => { const W = innerWidth - 24, H = innerHeight - 90, T = N * 2; let best = [0, 3]; for (let n = 3; n <= 8; n++) { if (T % n) continue; const r = T / n, c = Math.min((W - 9 * (n - 1)) / n, (H - 9 * (r - 1)) / r, 170); if (c > best[0]) best = [c, n]; } m.style.setProperty('--c', Math.floor(best[0]) + 'px'); m.style.gridTemplateColumns = `repeat(${best[1]},var(--c))`; };
  fit(); addEventListener('resize', fit); B.done.push(() => removeEventListener('resize', fit));
  m.onclick = async e => {
    const b = e.target.closest('button'); if (!b || lock || b.classList.contains('up')) return; b.classList.add('up'); b.setAttribute('aria-label', KINDS[b.dataset.k].label); snd.tap(); if (!first) { first = b; return; }
    const a = first; first = null; tries++;
    if (a.dataset.k === b.dataset.k) { a.classList.add('done'); b.classList.add('done'); B.get(2); if (!--left) { lock = true; const extra = Math.max(0, Math.round(N * 2.4 - tries)); if (extra) { B.get(extra); B.say(`+${extra} for a great memory!`); } await wait(1300); if (!B.off) B.over(); } }
    else { lock = true; await wait(show); for (const q of [a, b]) { q.classList.remove('up'); q.setAttribute('aria-label', 'Hidden card'); } lock = false; }
  };
}
function band(l, end) {
  const n = [4, 4, 6, 6][l], speed = [620, 470, 400, 290][l], singers = shuffle(ORDER).slice(0, n), notes = [262, 330, 392, 523, 587, 659], cols = ['#ffd5c4', '#cfeaf5', '#d3efc3', '#e3d3fb', '#fff0b8', '#fbd0e0'], song = [pick([...Array(n).keys()]), pick([...Array(n).keys()])]; let step = 0, mine = false;
  const B = board(end, 'Watch and listen', `<div id="band" class="n${n}">${singers.map((k, i) => `<button data-i="${i}" style="background:${cols[i]}" aria-label="${KINDS[k].label}">${ART.animal(k, 'ok')}</button>`).join('')}</div>`), btn = i => $(`#band [data-i="${i}"]`);
  const sing = (i, ms) => { const b = btn(i); tone(notes[i], ms / 1000, 'triangle', .16); b.classList.add('on'); b.innerHTML = ART.animal(singers[i], 'eat'); setTimeout(() => { b.classList.remove('on'); b.innerHTML = ART.animal(singers[i], 'ok'); }, ms * .75); };
  const perform = async () => { mine = false; B.say('Watch and listen'); await wait(700); for (const i of song) { if (B.off) return; sing(i, speed); await wait(speed + 90); } if (B.off) return; step = 0; mine = true; B.say(`Your turn! ${song.length} notes`); };
  $('#band').onclick = async e => {
    const b = e.target.closest('button'); if (!b || !mine) return; const i = +b.dataset.i;
    if (i !== song[step]) { mine = false; snd.no(); b.classList.add('bad'); B.say('Oops! Good song!'); await wait(1100); if (!B.off) B.over(); return; }
    sing(i, 320); if (++step === song.length) { mine = false; await wait(420); if (B.off) return; B.get(3); if (song.length >= 14) { B.say('Perfect show!'); await wait(900); if (!B.off) B.over(); return; } let nx = pick([...Array(n).keys()]); song.push(nx); perform(); }
  }; perform();
}
function lunch(l, end) {
  const choices = [3, 4, 5, 6][l], limit = [6, 4.5, 3.4, 2.5][l]; let hearts = 3, t = 40, left = limit, kind = null, lock = false, last = performance.now();
  const B = board(end, '40s', `<div id="lunch"><div class="lives" id="lives"></div><div class="big" id="guest"></div><div class="bar"><u id="lb"></u></div><div class="tray" id="lt" style="grid-template-columns:repeat(${choices > 4 ? 3 : choices},minmax(0,1fr))"></div></div>`), lives = () => $('#lives').innerHTML = Array.from({ length: 3 }, (_, i) => ico(i < hearts ? 'heart' : 'empty')).join('');
  const next = () => { kind = pick(ORDER.filter(k => k !== kind)); const k = KINDS[kind], rest = shuffle(Object.keys(FOODS).filter(f => f !== k.food && !(k.also || []).includes(f))).slice(0, choices - 1); left = limit; lock = false; $('#guest').innerHTML = ART.animal(kind, 'ok'); $('#guest').className = 'big'; $('#lt').innerHTML = shuffle([k.food, ...rest]).map(f => `<button data-f="${f}">${ico(f)}${FOODS[f]}</button>`).join(''); };
  const answer = async f => { if (lock) return; lock = true; const ok = f === KINDS[kind].food, g = $('#guest'); g.innerHTML = ART.animal(kind, ok ? 'happy' : 'sick'); g.classList.add(ok ? 'hop' : 'no'); const right = $(`#lt [data-f="${KINDS[kind].food}"]`); if (ok) B.get(2); else { snd.no(); hearts--; lives(); right.classList.add('right'); } await wait(ok ? 380 : 1000); if (B.off) return; if (!hearts || t <= 0) return B.over(); next(); };
  $('#lt').onclick = e => { const b = e.target.closest('button'); if (b) answer(b.dataset.f); }; lives(); next();
  B.every(() => { const n = performance.now(), d = Math.min(.3, (n - last) / 1000); last = n; if (document.hidden) return; t -= d; B.say(Math.max(0, Math.ceil(t)) + 's'); if (lock) return; left -= d; $('#lb').style.width = Math.max(0, left / limit * 100) + '%'; if (t <= 0) B.over(); else if (left <= 0) answer(null); }, 80);
}
function peek(l, end) {
  const stay = [1350, 1050, 820, 620][l], every = [850, 700, 560, 440][l], bad = [.12, .2, .28, .34][l]; let t = 25;
  const B = board(end, '25s', `<div id="peek">${Array.from({ length: 9 }, (_, i) => `<button data-i="${i}" aria-label="Burrow ${i + 1}"><span></span></button>`).join('')}</div>`);
  const pop = () => { if (B.off || t < .6) return; const free = [...document.querySelectorAll('#peek button:not(.up)')]; if (!free.length) return; const b = pick(free), no = Math.random() < bad, k = no ? 'cactus' : pick(ORDER), id = Math.random(); b.dataset.k = k; b.dataset.id = id; b.firstChild.innerHTML = no ? ART.item('cactus') : ART.animal(k, 'happy'); b.classList.remove('hit'); b.classList.add('up'); setTimeout(() => { if (b.dataset.id === String(id)) b.classList.remove('up'); }, stay); };
  $('#peek').onpointerdown = e => { const b = e.target.closest('button'); if (!b || !b.classList.contains('up')) return; b.classList.remove('up'); b.classList.add('hit'); b.dataset.id = ''; const r = b.getBoundingClientRect(); if (b.dataset.k === 'cactus') { snd.no(); B.get(-3); b.animate([{ translate: '-6px' }, { translate: '6px' }, { translate: 0 }], 220); } else { B.get(1); burst(r.left + r.width / 2, r.top + r.height / 2, 'star', 4, 60); } };
  B.every(pop, every); B.every(() => { if (document.hidden) return; t -= .25; B.say(Math.max(0, Math.ceil(t)) + 's'); if (t <= 0) B.over(); }, 250); pop();
}

// ---- Buttons and start ----
$('#bar').onclick = e => { const b = e.target.closest('button'); if (!b || busy) return; snd.tap(); ({ games: menu, shop: () => shop(), find: finder, me: () => S.me ? profile() : maker(true), next: askNext })[b.dataset.go](); };
$('#mute').onclick = () => { S.mute = !S.mute; save(); hud(); snd.tap(); };
document.querySelectorAll('i[data-i]').forEach(i => i.innerHTML = ART.item(i.dataset.i));
addEventListener('resize', () => nearby(here));
const begin = async () => { if (!await fromLink()) leave(); };
if (WORLD.start($('#view'), $('#labels'), { near: nearby, worker: id => { snd.tap(); badge(S.staff.find(w => w.id === id)); }, lost: () => openSheet('<h2>The zoo needs a rest</h2><p>Your zoo is saved. Reload the page to go back in.</p>', false) })) { WORLD.run(true); document.fonts?.ready.then(() => { WORLD.sign(); draw(); }); }
else openSheet('<h2>This device can’t show the 3D zoo</h2><p>You can still take care of your animals, shop and play every game. Tap Find to visit an animal.</p><button class="btn" data-close>Okay</button>', false, begin);
draw(); if (veil.hidden) begin();
}
