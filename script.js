/* ===== EDIT YOUR CONTENT HERE ===== */
const CONFIG = {
  email: 'vanshmalhotra24053@gmail.com',
  resumeUrl: 'resume.pdf',      // e.g. 'resume.pdf' — the download button appears when set
  formEndpoint: ''    // e.g. a Formspree URL — the form then sends directly
};
const SKILLS = {
  Languages: ['Python', 'JavaScript', 'Django'],
  Frontend: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'MERN', 'Flask', 'REST APIs'],
  Database: ['MongoDB', 'SQL'],
  'AI / ML': ['PyTorch', 'OpenCV'],
  Tools: ['Git', 'GitHub', 'Render', 'Netlify', 'WordPress']
};
const PROJECTS = [
  { id: 'verifake', short: 'VeriFake', name: 'VeriFake: Deepfake Detection', type: 'AI / ML',
    text: 'A proof-of-concept classifier that tells manipulated video apart from authentic footage.',
    tech: ['Python', 'PyTorch', 'OpenCV', 'Flask', 'JavaScript', 'HTML', 'CSS', 'GitHub', 'Render'],
    points: ['Extracts video frames with OpenCV', 'Classifies them with a ResNeXt-50 model built in PyTorch', 'Flask backend with an HTML, CSS and JavaScript interface', 'Deployed on Render'],
    flow: ['Video upload', 'OpenCV frames', 'ResNeXt-50', 'Real or fake verdict'], repo: 'https://github.com/Vansh8788/DeepFake-Detection-System', live: '' },
  { id: 'vendora', short: 'Vendora', name: 'Vendora: MERN E-commerce Platform', type: 'Full stack',
    text: 'One platform where small retailers list products, manage inventory and accept online payments.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'MERN', 'Tailwind CSS', 'REST APIs', 'Git', 'GitHub', 'Render'],
    points: ['Product listing and inventory management', 'JWT authentication with Redux Toolkit state', 'Stripe and Razorpay payment gateways', 'Image uploads with Cloudinary, deployed on Vercel and Render'],
    flow: ['React + Redux', 'Express REST API', 'JWT + payments', 'MongoDB'], repo: 'https://github.com/Vansh8788/Vendora-E-commerce-platform', live: '' },
  { id: 'weather', short: 'Weather', name: 'Weather Application', type: 'Frontend',
    text: 'A fast, distraction-free React app that shows live weather for any city.',
    tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'Git', 'GitHub', 'Netlify'],
    points: ['Live data from the OpenWeatherMap API', 'React Hooks: useState and useEffect', 'Geolocation support', 'Deployed on Netlify'],
    flow: ['City input', 'Axios / fetch', 'OpenWeatherMap API', 'React re-render'], repo: 'https://github.com/Vansh8788/Weather-Application', live: '' }
];
const LAYERS = [
  { name: 'Frontend', color: 0x5ee7ff, text: 'React.js, HTML and CSS: the screens people use.' },
  { name: 'Backend', color: 0xff6ba8, text: 'Node.js, Express.js, Flask, Django and REST APIs: the logic and access rules.' },
  { name: 'Database', color: 0xffb454, text: 'MongoDB and SQL: where the data lives.' }
];
/* ================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const allSkills = Object.values(SKILLS).flat();
const usedIn = skill => PROJECTS.filter(p => p.tech.includes(skill));
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); };
const go = id => $(id).scrollIntoView();

/* ---------- theme, menu, scroll ---------- */
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const setTheme = t => { document.documentElement.dataset.theme = t; store.set('theme', t); };
setTheme(store.get('theme') || 'dark');
const flipTheme = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
$('#themeBtn').onclick = flipTheme;
$('#burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#menu').classList.toggle('open'));
$('#menu').onclick = () => { $('#menu').classList.remove('open'); $('#burger').setAttribute('aria-expanded', false); };
$('#toTop').onclick = () => scrollTo(0, 0);
addEventListener('scroll', () => {
  $('#progress').style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`;
  $('#toTop').classList.toggle('show', scrollY > 600);
  let current = '';
  $$('main section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 3) current = '#' + s.id; });
  $$('#menu a').forEach(a => a.classList.toggle('on', a.hash === current));
}, { passive: true });

if (CONFIG.resumeUrl) { const r = $('#resumeBtn'); r.href = CONFIG.resumeUrl; r.hidden = false; }
$('#year').textContent = new Date().getFullYear();

/* ---------- typing line ---------- */
const roles = ['Full Stack Developer', 'MERN Stack Builder', 'Python & Flask Developer', 'Open to full-time roles'];
if (!calm) {
  let r = 0, i = roles[0].length, dir = -1;
  (function type() {
    i += dir;
    $('#typed').textContent = roles[r].slice(0, i);
    let wait = dir > 0 ? 70 : 35;
    if (i === roles[r].length) { dir = -1; wait = 1800; }
    if (i === 0) { dir = 1; r = (r + 1) % roles.length; }
    setTimeout(type, wait);
  })();
}

/* ---------- skills, charts ---------- */
let picked = null;
function pick(skill) {
  picked = picked === skill ? null : skill;
  $$('.pills button').forEach(b => b.classList.toggle('on', b.textContent === picked));
  $$('.project').forEach(c => c.classList.toggle('dim', !!picked && !PROJECTS[c.dataset.i].tech.includes(picked)));
  $$('#matrix tr').forEach(tr => tr.classList.toggle('hl', tr.dataset.skill === picked));
  if (picked) toast(usedIn(picked).length ? `${picked}: ${usedIn(picked).map(p => p.short).join(', ')}` : `${picked}: no listed project yet`);
}
for (const [group, list] of Object.entries(SKILLS)) {
  const box = el('div'); box.append(el('h3', { textContent: group }));
  const pills = el('div', { className: 'pills' });
  list.forEach(s => pills.append(el('button', { className: 'chip', textContent: s, onclick: () => pick(s) })));
  box.append(pills); $('#skillGroups').append(box);
}
const colors = ['#5ee7ff', '#ff6ba8', '#ffb454', '#8f8cff', '#b388ff', '#46e08a'];
let offset = 25;
Object.entries(SKILLS).forEach(([g, l], i) => {
  const share = l.length / allSkills.length * 100;
  $('#donut').innerHTML += `<circle cx="60" cy="60" r="46" fill="none" stroke="${colors[i]}" stroke-width="16" pathLength="100" stroke-dasharray="${share - 1} ${101 - share}" stroke-dashoffset="${offset}"><title>${g}: ${l.length}</title></circle>`;
  offset -= share;
  $('#legend').innerHTML += `<li><i style="background:${colors[i]}"></i>${g} (${l.length})</li>`;
});
$('#donut').innerHTML += `<text x="60" y="66" text-anchor="middle">${allSkills.length}</text>`;
$('#matrix').innerHTML = '<tr><th>Skill</th>' + PROJECTS.map(p => `<th>${p.short}</th>`).join('') + '</tr>' +
  allSkills.filter(s => usedIn(s).length).map(s => `<tr data-skill="${s}"><td>${s}</td>` + PROJECTS.map(p => p.tech.includes(s) ? '<td class="yes" aria-label="used">●</td>' : '<td aria-label="not used">·</td>').join('') + '</tr>').join('');

/* ---------- 3D skill globe (canvas projection) ---------- */
(() => {
  const cv = $('#globe'), ctx = cv.getContext('2d');
  const pts = allSkills.map((name, i) => {
    const y = 1 - (i + .5) / allSkills.length * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return { name, x: Math.cos(a) * r, y, z: Math.sin(a) * r };
  });
  let rx = -.3, ry = 0, drag = null, moved = 0, shown = [], visible = false;
  cv.onpointerdown = e => { drag = [e.clientX, e.clientY]; moved = 0; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => {
    if (!drag) return;
    const dx = e.clientX - drag[0], dy = e.clientY - drag[1];
    ry += dx * .008; rx += dy * .008; moved += Math.abs(dx) + Math.abs(dy); drag = [e.clientX, e.clientY];
  };
  cv.onpointerup = e => {
    drag = null;
    if (moved > 6) return;
    const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    const hit = [...shown].reverse().find(p => Math.abs(p.sx - x) < p.w / 2 + 8 && Math.abs(p.sy - y) < 16);
    if (hit) pick(hit.name);
  };
  cv.onpointercancel = () => drag = null;
  new IntersectionObserver(e => visible = e[0].isIntersecting).observe(cv);
  (function draw() {
    requestAnimationFrame(draw);
    if (!visible) return;
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio, 2);
    if (cv.width !== Math.round(w * d)) { cv.width = w * d; cv.height = h * d; }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
    if (!drag && !calm) ry += .004;
    const R = w * .36, css = getComputedStyle(document.documentElement);
    shown = pts.map(p => {
      const x = p.x * Math.cos(ry) + p.z * Math.sin(ry), z0 = p.z * Math.cos(ry) - p.x * Math.sin(ry);
      const y = p.y * Math.cos(rx) - z0 * Math.sin(rx), z = p.y * Math.sin(rx) + z0 * Math.cos(rx);
      const s = 2.6 / (2.6 - z);
      return { name: p.name, sx: w / 2 + x * R * s * .85, sy: h / 2 + y * R * s * .85, z };
    }).sort((a, b) => a.z - b.z);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    shown.forEach(p => {
      const depth = (p.z + 1) / 2;
      ctx.globalAlpha = .12 + depth * .2; ctx.strokeStyle = css.getPropertyValue('--a');
      ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(p.sx, p.sy); ctx.stroke();
      ctx.globalAlpha = .3 + depth * .7;
      ctx.fillStyle = css.getPropertyValue(p.name === picked ? '--b' : '--text');
      ctx.font = `600 ${11 + depth * 8}px Sora, sans-serif`;
      p.w = ctx.measureText(p.name).width;
      ctx.fillText(p.name, p.sx, p.sy);
    });
    ctx.globalAlpha = 1;
  })();
})();

/* ---------- projects ---------- */
const art = (i) => {
  const c = colors[i];
  const layers = [0, 1, 2].map(n => `<path d="M150 ${18 + n * 28}l80 ${22}-80 ${22}-80-22z" fill="${c}" fill-opacity="${.34 - n * .09}" stroke="${c}"/>`).reverse().join('');
  const nodes = [[60,60],[150,25],[240,60],[150,95]].map(([x,y]) => `<line x1="150" y1="60" x2="${x}" y2="${y}" stroke="${c}"/><circle cx="${x}" cy="${y}" r="11" fill="${c}" fill-opacity=".35" stroke="${c}"/>`).join('') + `<circle cx="150" cy="60" r="18" fill="${c}"/>`;
  const sun = `<circle cx="125" cy="50" r="28" fill="${c}"/><path d="M110 95h90a22 22 0 0 0 0-44 34 34 0 0 0-65-6 26 26 0 0 0-25 50z" fill="${c}" fill-opacity=".25" stroke="${c}"/>`;
  return `<svg viewBox="0 0 300 120" aria-hidden="true">${[layers, nodes, sun][i % 3]}</svg>`;
};
PROJECTS.forEach((p, i) => {
  const card = el('button', { className: 'card tilt project reveal', innerHTML: `${art(i)}<h3>${p.name}</h3><p>${p.text}</p><div class="tags">${p.tech.map(t => `<em>${t}</em>`).join('')}</div>` });
  card.dataset.i = i; card.dataset.type = p.type;
  card.onclick = () => {
    const links = [['repo', 'Source code'], ['live', 'Live demo']].filter(([k]) => p[k]).map(([k, label]) => `<a class="btn" href="${p[k]}" target="_blank" rel="noopener">${label}</a>`).join('');
    $('#modalBody').innerHTML = `<h3>${p.name}</h3><p class="sub">${p.text}</p><ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul><h3>Data flow</h3><div class="flow">${p.flow.map(x => `<span>${x}</span>`).join('<i>→</i>')}</div><div class="actions">${links}</div>`;
    $('#modal').showModal();
  };
  $('#projectGrid').append(card);
});
['All', ...new Set(PROJECTS.map(p => p.type))].forEach((t, i) => {
  const b = el('button', { className: 'chip' + (i ? '' : ' on'), textContent: t });
  b.onclick = () => {
    $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
    $$('.project').forEach(c => c.hidden = t !== 'All' && c.dataset.type !== t);
  };
  $('#filters').append(b);
});
$('#modal .close').onclick = () => $('#modal').close();
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

/* ---------- live weather demo ---------- */
$('#weatherForm').onsubmit = async e => {
  e.preventDefault();
  const out = $('#weatherOut'), q = $('#city').value.trim();
  if (!q) return;
  out.textContent = 'Fetching…';
  try {
    const geo = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(q)}`)).json();
    const place = geo.results?.[0];
    if (!place) { out.textContent = 'City not found. Check the spelling and try again.'; return; }
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`);
    if (!res.ok) throw new Error(res.status);
    const c = (await res.json()).current;
    out.textContent = '';
    out.append(el('strong', { textContent: `${Math.round(c.temperature_2m)}°C` }),
      el('p', { textContent: `${place.name}, ${place.country} · humidity ${c.relative_humidity_2m}% · wind ${c.wind_speed_10m} km/h` }));
  } catch { out.textContent = 'Could not reach the weather service. Please try again.'; }
};

/* ---------- degree progress: Aug 2023 to Jun 2027 ---------- */
const done = Math.min(100, Math.max(0, (Date.now() - new Date(2023, 7)) / (new Date(2027, 5) - new Date(2023, 7)) * 100));
$('#degreeText').textContent = `About ${Math.round(done)}% of the four-year degree timeline`;

/* ---------- reveal + tilt ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  if (e.target.contains($('#degreeBar'))) $('#degreeBar').style.width = done + '%';
  io.unobserve(e.target);
}), { threshold: .15 });
$$('.reveal').forEach(n => io.observe(n));
if (!calm && matchMedia('(hover: hover)').matches) $$('.tilt').forEach(c => {
  c.onpointermove = e => {
    const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    c.style.transform = `perspective(800px) rotateX(${(.5 - y) * 9}deg) rotateY(${(x - .5) * 9}deg)`;
    c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
  };
  c.onpointerleave = () => c.style.transform = '';
});

/* ---------- terminal ---------- */
const CMDS = {
  help: () => 'about  skills  projects  education  contact  theme  hire  clear',
  about: () => 'Vansh Malhotra, CSE undergraduate and full stack developer.',
  skills: () => Object.entries(SKILLS).map(([g, l]) => `${g}: ${l.join(', ')}`).join('\n'),
  projects: () => PROJECTS.map(p => `• ${p.name} (${p.type})`).join('\n'),
  education: () => 'B.Tech CSE, IEC College of Engineering, 2023–2027\nClass 12, Cambridge School, 2022–2023',
  contact: () => `${CONFIG.email}\n+91 70420 26686\ngithub.com/Vansh8788`,
  theme: () => (flipTheme(), 'Theme switched.'),
  hire: () => (go('#contact'), 'Great choice. Taking you to the contact form.')
};
function run(raw) {
  const cmd = raw.trim().toLowerCase(), out = $('#termOut');
  if (!cmd) return;
  if (cmd === 'clear') { out.textContent = ''; return; }
  out.append(el('b', { textContent: `$ ${cmd}\n` }), (Object.hasOwn(CMDS, cmd) ? CMDS[cmd]() : `Unknown command: ${cmd}. Try "help".`) + '\n');
  out.scrollTop = out.scrollHeight;
}
$('#termForm').onsubmit = e => { e.preventDefault(); run($('#termIn').value); $('#termIn').value = ''; };
['help', 'about', 'skills', 'projects', 'hire'].forEach(c => $('#termQuick').append(el('button', { className: 'chip', textContent: c, onclick: () => run(c) })));
run('help');

/* ---------- contact ---------- */
$('#copyMail').onclick = async () => { try { await navigator.clipboard.writeText(CONFIG.email); toast('Email copied'); } catch { toast(CONFIG.email); } };
$('#vcard').onclick = () => {
  const v = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Malhotra;Vansh;;;', 'FN:Vansh Malhotra', 'TITLE:Full Stack Developer', `EMAIL:${CONFIG.email}`, 'TEL:+917042026686', 'URL:https://www.linkedin.com/in/vanshmalhotra-1b25342a7', 'END:VCARD'].join('\r\n');
  const a = el('a', { href: URL.createObjectURL(new Blob([v], { type: 'text/vcard' })), download: 'Vansh Malhotra.vcf' });
  a.click(); URL.revokeObjectURL(a.href);
};
$('#contactForm').onsubmit = async e => {
  e.preventDefault();
  const form = e.target, data = new FormData(form);
  if (CONFIG.formEndpoint) {
    try {
      const res = await fetch(CONFIG.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      form.reset(); toast('Message sent');
    } catch { toast('Message not sent. Please email me directly.'); }
  } else {
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Portfolio message from ' + data.get('name'))}&body=${encodeURIComponent(data.get('message') + '\n\nReply to: ' + data.get('email'))}`;
  }
};
if (CONFIG.formEndpoint) $('#formNote').textContent = '';

/* ---------- command palette ---------- */
const actions = [
  ['Go to Skills', () => go('#skills')], ['Go to Projects', () => go('#projects')], ['Go to Education', () => go('#education')],
  ['Go to Terminal', () => go('#terminal-sec')], ['Go to Contact', () => go('#contact')], ['Toggle theme', flipTheme],
  ['Copy email', () => $('#copyMail').click()], ['Save contact', () => $('#vcard').click()]
];
let matches = actions, sel = 0;
const choose = i => { const a = matches[i]; if (a) { $('#palette').close(); setTimeout(a[1], 30); } };
function renderPal() {
  $('#palList').textContent = '';
  matches.forEach((a, i) => $('#palList').append(el('li', { textContent: a[0], className: i === sel ? 'sel' : '', onclick: () => choose(i) })));
}
function openPal() { if ($('#palette').open) return $('#palette').close(); $('#palIn').value = ''; matches = actions; sel = 0; renderPal(); $('#palette').showModal(); }
$('#cmdBtn').onclick = openPal;
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPal(); } });
$('#palIn').oninput = e => { matches = actions.filter(a => a[0].toLowerCase().includes(e.target.value.toLowerCase())); sel = 0; renderPal(); };
$('#palIn').onkeydown = e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % (matches.length || 1); renderPal(); }
  if (e.key === 'Enter') choose(sel);
};

/* ---------- Three.js: background stars + exploded full-stack model ---------- */
(() => {
  const host = $('#stack');
  const fail = () => { host.innerHTML = '<p class="sub" style="padding-top:40%">3D view is not available on this device.</p>'; };
  if (!window.THREE) return fail();
  let bg, fg;
  try {
    bg = new THREE.WebGLRenderer({ canvas: $('#space'), alpha: true });
    fg = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch { return fail(); }
  [bg, fg].forEach(r => r.setPixelRatio(Math.min(devicePixelRatio, 2)));
  host.append(fg.domElement);

  // stars
  const bgScene = new THREE.Scene(), bgCam = new THREE.PerspectiveCamera(70, 1, .1, 200);
  const N = innerWidth < 700 ? 700 : 1800, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), tmp = new THREE.Color();
  for (let i = 0; i < N; i++) {
    pos.set([(Math.random() - .5) * 90, (Math.random() - .5) * 90, (Math.random() - .5) * 60 - 10], i * 3);
    tmp.set([0x5ee7ff, 0xff6ba8, 0xffb454, 0x8f8cff][i % 4]); col.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: .13, vertexColors: true, transparent: true, opacity: .8 }));
  bgScene.add(stars); bgCam.position.z = 20;
  const wf = (g, c, o, x, y, z) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: o })); m.position.set(x, y, z); bgScene.add(m); return m; };
  const shapes = [wf(new THREE.IcosahedronGeometry(4, 1), 0x5ee7ff, .2, -15, 5, -8), wf(new THREE.TorusKnotGeometry(2.2, .6, 120, 16), 0xff6ba8, .18, 16, -7, -6), wf(new THREE.TorusGeometry(3, .5, 12, 48), 0xffb454, .16, 12, 11, -12), wf(new THREE.OctahedronGeometry(2.4), 0x8f8cff, .2, -13, -16, -6)];

  // stack model
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 100);
  cam.position.set(0, 5.6, 13.5); cam.lookAt(0, 0, 0);
  scene.add(new THREE.AmbientLight(0xffffff, .65));
  const sun = new THREE.DirectionalLight(0xffffff, .8); sun.position.set(4, 8, 6); scene.add(sun);
  const rig = new THREE.Group(); scene.add(rig);
  const mat = (color, opacity = 1) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: .25, roughness: .4, transparent: true, opacity });
  const box = (w, h, d, color, x, y, z, parent, opacity) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, opacity)); m.position.set(x, y, z); parent.add(m); return m; };

  const layers = LAYERS.map((l, i) => {
    const g = new THREE.Group(); g.position.y = (1 - i) * 2.1;
    const slab = box(5, .18, 3.4, l.color, 0, 0, 0, g, .2);
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(slab.geometry), new THREE.LineBasicMaterial({ color: l.color })));
    g.userData.index = i; rig.add(g); return g;
  });
  // frontend: a browser window laid out in blocks
  box(4.2, .12, .35, 0x5ee7ff, 0, .2, -1.3, layers[0]);
  box(1.1, .12, 2, 0x8f8cff, -1.55, .2, .15, layers[0]);
  [0, 1, 2].forEach(i => box(.75, .3, .9, 0x5ee7ff, -.35 + i * .95, .3, -.4, layers[0]));
  box(2.65, .12, .8, 0x9fd0ff, .6, .2, .75, layers[0]);
  // backend: server blocks
  const servers = [-1.5, 0, 1.5].map(x => box(.95, .7, .95, 0xff6ba8, x, .45, 0, layers[1], .9));
  // database: stacked discs
  [-1.1, 1.1].forEach(x => [0, 1, 2].forEach(k => {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .2, 32), mat(0xffb454, .9)); d.position.set(x, .24 + k * .27, 0); layers[2].add(d);
  }));
  // request/response packets travelling between layers
  const packets = Array.from({ length: 14 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 10), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x5ee7ff : 0xffb454 }));
    m.userData = { x: (i % 5 - 2) * .85, z: (i % 3 - 1) * .8, off: i / 14, dir: i % 2 ? -1 : 1 };
    rig.add(m); return m;
  });

  let active = -1, spin = -.6, drag = null, mx = 0, my = 0;
  const select = i => {
    active = active === i ? -1 : i;
    $$('.layer-tabs button').forEach(b => b.classList.toggle('on', +b.dataset.layer === active));
    $('#layerInfo').textContent = active < 0 ? 'Drag to rotate. Pick a layer to inspect it.' : LAYERS[active].text;
  };
  $$('.layer-tabs button').forEach(b => b.onclick = () => select(+b.dataset.layer));
  const ray = new THREE.Raycaster();
  let start = 0;
  host.onpointerdown = e => { drag = e.clientX; start = e.clientX; };
  addEventListener('pointerup', e => {
    if (drag !== null && Math.abs(e.clientX - start) < 6 && host.contains(e.target)) {
      const b = host.getBoundingClientRect();
      ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: -(e.clientY - b.top) / b.height * 2 + 1 }, cam);
      const hit = ray.intersectObjects(layers, true)[0];
      if (hit) { let o = hit.object; while (o.userData.index === undefined) o = o.parent; select(o.userData.index); }
    }
    drag = null;
  });
  addEventListener('pointercancel', () => drag = null);
  addEventListener('pointermove', e => {
    mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
    if (drag !== null) { spin += (e.clientX - drag) * .01; drag = e.clientX; }
  });

  const resize = () => {
    bg.setSize(innerWidth, innerHeight, false); bgCam.aspect = innerWidth / innerHeight; bgCam.updateProjectionMatrix();
    const w = host.clientWidth, h = host.clientHeight;
    fg.setSize(w, h); cam.aspect = w / h;
    cam.fov = cam.aspect < 1.05 ? 2 * Math.atan(Math.tan(35 * Math.PI / 360) * 1.05 / cam.aspect) * 180 / Math.PI : 35; // keep the model in frame on narrow screens
    cam.updateProjectionMatrix();
  };
  addEventListener('resize', resize); resize();

  let onScreen = true;
  new IntersectionObserver(e => onScreen = e[0].isIntersecting).observe(host);
  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    const t = calm ? 0 : clock.getElapsedTime();
    stars.rotation.y = t * .012 + mx * .12;
    stars.rotation.x = my * .08;
    bgCam.position.y = -scrollY * .004;
    shapes.forEach((m, i) => { m.rotation.x = t * .12 * (i + 1) * .6 + my; m.rotation.y = t * .1 * (i % 2 ? -1 : 1) + mx; });
    bg.render(bgScene, bgCam);
    if (!onScreen) return;
    rig.rotation.y = spin + Math.sin(t * .3) * .35;
    layers.forEach((g, i) => {
      const on = active === i;
      g.position.y += ((1 - i) * (active < 0 ? 2.1 : 2.4) - g.position.y) * .08;
      const s = g.scale.x + ((on ? 1.12 : active < 0 ? 1 : .86) - g.scale.x) * .1; g.scale.setScalar(s);
    });
    servers.forEach((s, i) => s.scale.y = 1 + Math.sin(t * 2 + i * 1.7) * .18);
    packets.forEach(p => {
      const u = p.userData, k = ((t * .22 * u.dir + u.off) % 1 + 1) % 1;
      p.position.set(u.x, 2.3 - k * 4.4, u.z);
    });
    fg.render(scene, cam);
  })();
})();

/* ---------- cursor glow ---------- */
if (!calm) addEventListener('pointermove', e => { const g = $('#glow'); g.style.setProperty('--gx', e.clientX + 'px'); g.style.setProperty('--gy', e.clientY + 'px'); }, { passive: true });
