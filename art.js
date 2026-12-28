// The small drawn icons (food, coins, tools) and the pictures of animals and decorations used on buttons.
// Animal and decoration pictures are photos taken of the same 3D models that live in the zoo (see sprites/).
const ART = (() => {
  let n = 0;
  const svg = (w, h, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" ${extra}>${body}</svg>`;
  // Storybook look: shaded shapes get a warm ink outline, as if drawn with a brown pen.
  const INK = '#5a3838';
  const pen = f => f.startsWith('url(') && !f.startsWith('url(#y') ? `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"` : '';
  const ell = (x, y, rx, ry, f, t = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${pen(f)} ${t}/>`;
  const path = (d, f, t = '') => `<path d="${d}" fill="${f}" ${pen(f)} ${t}/>`;
  const line = (d, c, w, t = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${t}/>`;
  const rot = (a, x, y) => `transform="rotate(${a} ${x} ${y})"`;
  // Light comes from the top left everywhere.
  const ball = (id, a, b, c) => `<radialGradient id="${id}" cx=".36" cy=".24" r=".86"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const down = (id, a, b) => `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

  // --- Food and icons, 64 x 64 ---
  const leaf = (x, y, a, c = '#4cae4f', l = 20) => `<g transform="translate(${x} ${y}) rotate(${a})">${path(`M0 0Q${l / 2} ${-l * .42} ${l} 0Q${l / 2} ${l * .42} 0 0Z`, c)}${line(`M2 0H${l - 4}`, '#ffffff66', 1.4)}</g>`;
  const ITEMS = {
    bamboo: () => [20, 34, 47].map((x, i) => `<g transform="rotate(${[-9, 2, 12][i]} ${x} 56)"><rect x="${x - 5}" y="${[10, 5, 14][i]}" width="10" height="${[48, 54, 44][i]}" rx="3" fill="#7cc04b"/><rect x="${x - 4}" y="${[10, 5, 14][i]}" width="3" height="${[48, 54, 44][i]}" fill="#bfe37f"/>${line(`M${x - 5} 26h10M${x - 5} 43h10`, '#3f8a34', 2.4)}</g>`).join('') + leaf(38, 18, -28) + leaf(18, 24, 200) + leaf(48, 32, 10),
    seeds: () => path('M8 34H56Q54 57 32 57T8 34Z', '#e2703a') + path('M8 34H56L54 41H10Z', '#ffb277') + ell(32, 33, 24, 9, '#7a4a22') + [[18, 30], [26, 27], [35, 26], [44, 30], [22, 35], [31, 33], [40, 35]].map(([x, y], i) => ell(x, y, 5, 3.2, ['#ffe08a', '#f4b43c', '#5a4636'][i % 3], rot(i * 37, x, y))).join(''),
    meat: () => line('M44 20L55 9', '#fff4e2', 8) + ell(55, 7, 5, 5, '#fff4e2') + ell(58, 12, 5, 5, '#fff4e2') + path('M12 30C16 12 42 8 48 22 54 38 38 58 22 55 8 52 8 40 12 30Z', '#b83a35') + path('M15 30C19 16 39 13 44 23 47 32 36 48 23 48 12 46 12 38 15 30Z', '#e8685a') + ell(24, 27, 8, 4, '#ffb3a1', rot(-28, 24, 27)),
    grass: () => [[14, -18], [20, -10], [27, -3], [34, 3], [41, 9], [48, 17]].map(([x, a], i) => `<g transform="rotate(${a} ${x} 56)">${path(`M${x - 5} 57Q${x - 4} 24 ${x} ${8 + i % 2 * 8}Q${x + 6} 28 ${x + 5} 57Z`, i % 2 ? '#79c94e' : '#4aa544')}</g>`).join('') + '<rect x="12" y="42" width="39" height="8" rx="4" fill="#e9b64e"/>',
    melon: () => path('M5 22H59Q57 54 32 56T5 22Z', '#2f8f46') + path('M9 22H55Q53 49 32 51T9 22Z', '#d9f2a6') + path('M12 22H52Q50 45 32 47T12 22Z', '#f4515c') + [[22, 29], [32, 33], [42, 29], [27, 39], [37, 39]].map(([x, y]) => ell(x, y, 2, 3.2, '#4a1c25')).join(''),
    leaves: () => line('M10 56Q30 38 54 10', '#8a5a34', 4) + leaf(20, 46, -100, '#3f9c4a', 23) + leaf(24, 43, 14, '#6fc254', 24) + leaf(34, 33, -110, '#58b350', 24) + leaf(38, 29, 4, '#3f9c4a', 23) + leaf(47, 19, -80, '#6fc254', 17),
    banana: () => path('M14 12Q12 48 50 54 57 53 57 46 32 42 24 10Z', '#f2b91f') + path('M18 12Q19 42 54 49L57 46Q32 42 24 10Z', '#ffe066') + path('M13 13L15 5H22L24 11Z', '#7b5a24') + ell(54, 50, 4, 4, '#7b5a24'),
    fish: () => path('M46 32L61 18Q57 32 61 46Z', '#3a86c8') + path('M4 33Q22 10 50 32 22 56 4 33Z', '#4fa9e6') + path('M4 33Q24 40 50 32 22 56 4 33Z', '#c6ecff') + ell(15, 30, 3.4, 3.4, '#14263c') + ell(14, 29, 1.2, 1.2, '#fff') + line('M23 25Q28 32 23 40', '#2a6ea8', 2.4),
    carrot: () => path('M44 20Q56 30 40 42L10 58Q6 58 8 52L24 24Q34 10 44 20Z', '#f58a34') + path('M38 18Q26 20 22 32L10 54 28 34Q40 26 38 18Z', '#ffb877') + line('M27 30l8 6M20 42l6 4', '#c96118', 2.6) + path('M42 22Q38 8 46 4 48 12 48 16 54 6 61 8 58 16 52 19 60 20 62 27 52 30 42 22Z', '#5fb052'),
    berries: () => line('M32 8Q22 20 20 34M32 8Q42 18 44 34M32 8V44', '#5b8a45', 3) + leaf(32, 10, -10, '#6fc254', 22) + [[20, 40, '#d9455f'], [44, 40, '#5a62c9'], [32, 50, '#d9455f']].map(([x, y, c]) => ell(x, y, 11, 11, c) + ell(x - 4, y - 4, 3.4, 2.6, '#fff', 'opacity=".65"')).join(''),
    bugs: () => ell(22, 22, 14, 9, '#cfeefb', rot(28, 22, 22)) + ell(42, 22, 14, 9, '#cfeefb', rot(-28, 42, 22)) + ell(32, 38, 12, 17, '#7a5bb5') + line('M21 36h22M23 46h18', '#ffd86b', 4) + ell(32, 20, 9, 8, '#4a3a63') + ell(28, 19, 2.6, 2.6, '#fff') + ell(36, 19, 2.6, 2.6, '#fff') + line('M28 13Q25 6 20 6M36 13Q39 6 44 6', '#4a3a63', 2.4),
    cactus: () => path('M22 60V22Q22 8 32 8T42 22V60Z', '#6fb35a') + path('M22 44H14Q6 44 6 34V28H14V34H22ZM42 38H50V24H58V34Q58 46 48 46H42Z', '#6fb35a') + line('M28 18v34M36 18v34', '#4c8a44', 2) + ell(32, 8, 6, 5, '#ff8fb0'),
    star: () => path('M32 4L41 23 61 25 46 39 50 59 32 49 14 59 18 39 3 25 23 23Z', '#ffc940') + path('M32 10L38 25 24 30 12 28 25 25Z', '#ffe9a0'),
    cart: () => path('M4 10H14L22 42H52L60 18H17Z', '#e2604f') + path('M18 20H58L56 26H19Z', '#ff9d88') + ell(26, 53, 5.500, 5.500, '#55353a') + ell(48, 53, 5.500, 5.500, '#55353a'),
    log: () => '<rect x="6" y="22" width="52" height="30" rx="14" fill="#a8744a"/><rect x="10" y="25" width="42" height="6" rx="3" fill="#cf9d70"/>' + ell(47, 37, 10, 14, '#e8c79c') + ell(47, 37, 5, 8, '#c99b68'),
    water: () => path('M12 24H52L47 57H17Z', '#e8483f') + path('M12 24H28L27 57H17Z', '#ff7f6c') + ell(32, 24, 20, 7, '#ffd4c9') + ell(32, 25, 17, 5, '#4fc3f7') + ell(27, 24, 7, 1.8, '#dff6ff') + line('M12 24Q32-10 52 24', '#8a93a3', 3.2),
    coin: () => ell(32, 34, 26, 26, '#b86a0c') + ell(32, 31, 26, 26, '#ffc72e') + ell(32, 31, 19, 19, '#f2a413') + path('M32 18l4 8.500 9 1.200-6.600 6.300 1.700 9L32 38.700 23.900 43l1.700-9L19 27.700l9-1.200Z', '#fff0a8') + line('M13 25Q18 12 30 9', '#fff6cf', 3.4),
    gem: () => path('M16 10H48L60 27 32 58 4 27Z', '#22b8cf') + path('M16 10H48L42 27H22Z', '#a5f3fc') + path('M4 27H22L32 58Z', '#67e8f9') + path('M22 27H42L32 58Z', '#38d3ea'),
    rock: () => path('M8 46Q4 28 20 16 36 6 50 20 62 34 56 48 48 58 30 57 12 57 8 46Z', '#77718a') + path('M14 32Q20 16 38 16 28 26 27 38Z', '#aaa4bb') + line('M40 28l6 8-4 8', '#575169', 3),
    heart: () => path('M32 57C8 40 4 26 9 17 16 6 28 9 32 19 36 9 48 6 55 17 60 26 56 40 32 57Z', '#f0344f') + ell(19, 21, 7, 4.500, '#ffb3bd', rot(-38, 19, 21)),
    empty: () => path('M32 57C8 40 4 26 9 17 16 6 28 9 32 19 36 9 48 6 55 17 60 26 56 40 32 57Z', '#d9cfc4'),
    hammer: () => `<g transform="rotate(38 32 32)"><rect x="28" y="22" width="9" height="40" rx="4" fill="#b8743a"/><rect x="29.500" y="22" width="3" height="38" fill="#e2a566"/><rect x="11" y="4" width="43" height="22" rx="5" fill="#6b7488"/><rect x="11" y="4" width="43" height="9" rx="4.500" fill="#b9c2d3"/></g>`,
    moon: () => path('M42 6A27 27 0 1 0 58 44 23 23 0 0 1 42 6Z', '#ffe08a') + path('M35 8A25 25 0 0 0 12 40 27 27 0 0 1 35 8Z', '#fff6cf'),
    play: () => '<rect x="4" y="17" width="56" height="34" rx="17" fill="#6d3fc0"/><rect x="4" y="15" width="56" height="31" rx="15.500" fill="#9a6cf0"/>' + line('M20 23V37M13 30H27', '#fff', 5.500) + ell(42, 34, 4.500, 4.500, '#ffd23f') + ell(50, 26, 4.500, 4.500, '#ff7f8e'),
    zoo: () => path('M8 58V26Q32-2 56 26V58H45V34Q32 18 19 34V58Z', '#e8483f') + path('M8 58V26Q32-2 56 26L52 27Q32 5 13 28V58Z', '#ff8a6b') + path('M20 58V34Q32 20 44 34V58Z', '#7bd0f5') + path('M20 58V48Q32 40 44 48V58Z', '#5cb85c'),
    friend: () => path('M32 58C9 43 5 29 9 20 15 8 28 11 32 21 36 11 49 8 55 20 59 29 55 43 32 58Z', '#9a6cf0') + ell(32, 40, 10, 8, '#fff') + ell(20, 30, 4.4, 5.4, '#fff') + ell(28, 24, 4.4, 5.6, '#fff') + ell(36, 24, 4.4, 5.6, '#fff') + ell(44, 30, 4.4, 5.4, '#fff'),
    ball: () => ell(32, 32, 26, 26, '#fff8ea') + path('M32 32L32 6A26 26 0 0 1 54.500 19Z', '#e2604f') + path('M32 32L54.500 45A26 26 0 0 1 32 58Z', '#4fa9e6') + path('M32 32L9.500 45A26 26 0 0 1 9.500 19Z', '#ffc940') + ell(32, 32, 6, 6, '#fff'),
    hanger: () => path('M22 14L8 22 13 34 19 31V56H45V31L51 34 56 22 42 14Q32 24 22 14Z', '#f27fa9') + path('M19 40H45V46H19Z', '#fff'),
    bowl: () => path('M6 30H58L51 54H13Z', '#4a90d9') + ell(32, 30, 26, 8, '#8a5a34') + ell(22, 27, 6, 5, '#c98b4e') + ell(33, 25, 7, 6, '#b8743a') + ell(43, 28, 6, 5, '#d9a066'),
    back: () => line('M50 32H14M28 17L13 32L28 47', '#55353a', 7),
    map: () => path('M6 14L24 7V50L6 57Z', '#cfe9b8') + path('M24 7L41 14V57L24 50Z', '#fff3cf') + path('M41 14L58 7V50L41 57Z', '#bfe3f2') + line('M12 44Q22 30 32 36T51 20', '#e2604f', 3),
    soundOn: () => path('M8 24H20L34 11V53L20 40H8Z', '#5a3b1c') + line('M42 23Q49 32 42 41M49 15Q61 32 49 49', '#5a3b1c', 5),
    soundOff: () => path('M8 24H20L34 11V53L20 40H8Z', '#5a3b1c') + line('M43 25L57 39M57 25L43 39', '#5a3b1c', 5),
  };
  const inked = (s, w = 3.4) => `<g stroke="${INK}" stroke-width="${w}" stroke-linejoin="round">${s.replace(/stroke="[^"]*"/g, m => m).replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${+v + w}"`).replace(/stroke="#[0-9a-f]+"/gi, `stroke="${INK}"`)}</g>${s}`;
  const item = (k, s = '') => svg(64, 64, inked(ITEMS[k]()), `aria-hidden="true" overflow="visible" ${s}`);
  const cloud = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">${ell(0, 0, 48, 19, '#8fb0c6')}${ell(-17, -12, 24, 21, '#8fb0c6')}${ell(14, -17, 28, 26, '#8fb0c6')}${ell(4, 9, 40, 10, '#8fb0c6')}${ell(0, 0, 46, 17, '#fff')}${ell(-17, -12, 22, 19, '#fff')}${ell(14, -17, 26, 24, '#fff')}${ell(4, 9, 38, 8, '#d5e9fb')}</g>`;
  const LOOK = {
    skin: ['#ffe0c7', '#f9c9a0', '#e5a878', '#c68655', '#99613b', '#6b412a'],
    hair: ['short', 'bob', 'long', 'pony', 'pigtails', 'buns', 'curly', 'braids', 'spiky'],
    hairColor: ['#2f2430', '#5e3a28', '#9a5b30', '#d98c3f', '#f3cf73', '#c9452f', '#f08fb5', '#8d74d8', '#4fa9d8'],
    eyes: ['#7a4a2f', '#3f7fb5', '#4c9a5c', '#7d6bb8', '#3a2f38'],
    outfit: ['tee', 'overalls', 'dress', 'hoodie', 'keeper', 'coat', 'sporty'],
    color: ['#e2604f', '#f5a03c', '#ffd04f', '#7cbf67', '#57b5d9', '#6b82d6', '#b07ad6', '#f090b4', '#fdf7ee', '#5b5163'],
    hat: ['none', 'safari', 'bow', 'cap', 'crown', 'flower', 'panda', 'bunny', 'party', 'cowboy', 'beanie', 'wizard', 'tiara'],
    extra: ['none', 'glasses', 'freckles', 'shades', 'star', 'hearts', 'whiskers'],
    back: ['none', 'pack', 'cape', 'wings'],
  };
  // Every animal has a strip of four photos: ok, happy, sick, eat.
  const MOODS = ['ok', 'happy', 'sick', 'eat'], DECOR = ['flowers', 'bench', 'balloons', 'lamp', 'topiary', 'icecream', 'pond', 'slide', 'fountain', 'train', 'carousel', 'rainbow', 'statue', 'castle'];
  const crop = (src, i, many, w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="photo" aria-hidden="true"><image href="${src}" x="${-i * w}" width="${w * many}" height="${h}" preserveAspectRatio="none"/></svg>`;
  const strip = k => `sprites/${k}.webp`, cell = m => Math.max(0, MOODS.indexOf(m));
  const animal = (k, mood = 'ok') => crop(strip(k), cell(mood), 4, 200, 222), decor = k => crop('sprites/decor.webp', DECOR.indexOf(k), DECOR.length, 116, 114);
  const worker = i => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${i * 120 + 24} 8 72 136" width="72" height="136" class="photo" aria-hidden="true"><image href="sprites/workers.webp" width="960" height="152"/></svg>`;
  return { animal, item, decor, worker, strip, cell, LOOK, cloud, svg };
})();
