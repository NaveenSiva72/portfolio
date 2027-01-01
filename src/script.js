// Theme switch, phone menu, mouse trail and scroll animation. The page reads fine without it.
const $ = id => document.getElementById(id);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- theme ---------- */
const isLight = () => root.dataset.theme === 'light';
function showTheme() {
  $('theme').setAttribute('aria-label', isLight() ? 'Switch to dark' : 'Switch to light');
  document.querySelector('meta[name=theme-color]').content = isLight() ? '#ffffff' : '#1b2029';
}
$('theme').addEventListener('click', () => {
  root.dataset.theme = isLight() ? 'dark' : 'light';
  try { localStorage.theme = root.dataset.theme; } catch { /* private browsing */ }
  showTheme();
});
showTheme();

/* ---------- phone menu ---------- */
const drawer = $('drawer'), menu = $('menu');
function setMenu(open) {
  drawer.hidden = !open;
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(drawer.hidden));
drawer.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) { setMenu(false); menu.focus(); } });

/* ---------- mouse: light the hexagons the cursor passes ---------- */
const CELL = 30, cells = new Map(), canvas = $('trail'), pen = canvas.getContext('2d');
let past = null, painted = false;
const aim = { x: 0, y: 0 }, lean = { x: 0, y: 0 };

function light(x, y) {
  const w = CELL * Math.sqrt(3), h = CELL * 1.5, row = Math.round(y / h);
  for (let r = row - 2; r <= row + 2; r++) {
    const off = r % 2 ? w / 2 : 0, col = Math.round((x - off) / w);
    for (let c = col - 1; c <= col + 1; c++) {
      const cx = c * w + off, cy = r * h, v = 1 - Math.hypot(cx - x, cy - y) / 75, key = r + ',' + c;
      if (v > (cells.get(key)?.v ?? 0)) cells.set(key, { x: cx, y: cy, v });
    }
  }
}
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  const x = e.clientX, y = e.clientY;
  aim.x = x / innerWidth - .5; aim.y = y / innerHeight - .5;
  if (calm.matches) return;
  const p = past || { x, y }, steps = Math.min(40, Math.ceil(Math.hypot(x - p.x, y - p.y) / 14) || 1);
  for (let i = 1; i <= steps; i++) light(p.x + (x - p.x) * i / steps, p.y + (y - p.y) * i / steps);
  past = { x, y };
});
root.addEventListener('pointerleave', () => { past = null; });

function paintTrail() {
  if (!cells.size && !painted) return;
  const s = Math.min(2, devicePixelRatio || 1), W = canvas.clientWidth, H = canvas.clientHeight;
  if (canvas.width !== Math.round(W * s) || canvas.height !== Math.round(H * s)) { canvas.width = Math.round(W * s); canvas.height = Math.round(H * s); }
  pen.setTransform(s, 0, 0, s, 0, 0);
  pen.clearRect(0, 0, W, H);
  painted = cells.size > 0;
  pen.strokeStyle = pen.fillStyle = isLight() ? '#0a8a66' : '#19b98d';
  pen.lineWidth = 1.5;
  for (const [key, c] of cells) {
    const R = (CELL - 3) * (.55 + .45 * c.v);
    pen.beginPath();
    for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; pen.lineTo(c.x + Math.cos(a) * R, c.y + Math.sin(a) * R); }
    pen.closePath();
    pen.globalAlpha = c.v * .2; pen.fill();
    pen.globalAlpha = c.v * .85; pen.stroke();
    c.v *= .968;
    if (c.v < .02) cells.delete(key);
  }
  pen.globalAlpha = 1;
}

// The portrait and its hexagon lean apart as the mouse moves.
function leanPortrait() {
  const k = calm.matches ? 0 : .08, dx = (aim.x - lean.x) * k, dy = (aim.y - lean.y) * k;
  if (Math.abs(dx) + Math.abs(dy) < .0001) return;
  lean.x += dx; lean.y += dy;
  $('hex').setAttribute('transform', `translate(${(-lean.x * 24).toFixed(1)} ${(-lean.y * 18).toFixed(1)}) rotate(${(lean.x * 7).toFixed(2)} 522 455)`);
  $('pic').setAttribute('transform', `translate(${(lean.x * 16).toFixed(1)} ${(lean.y * 11).toFixed(1)})`);
}

/* ---------- scroll: blocks move in as they enter and out as they leave ---------- */
const unit = v => Math.max(0, Math.min(1, v));
const ease = v => 1 - (1 - v) ** 3;
const blocks = [...document.querySelectorAll('[data-move], [data-leave]')].map(el => ({ el, leave: !!el.dataset.leave, dir: el.dataset.leave || el.dataset.move, y: 0 }));
const sections = [...document.querySelectorAll('main > section')];
const links = [...document.querySelectorAll('header nav a')];
const topName = document.querySelector('.name'), bigName = document.querySelector('.big');
let lastView = '';

function moveBlocks() {
  const H = innerHeight, page = document.body.getBoundingClientRect(), left = page.bottom - H;
  const view = [Math.round(page.top), Math.round(page.height), page.width, H, calm.matches].join();
  if (view === lastView) return;
  lastView = view;
  const far = page.width > 860 ? 90 : 36;
  const seen = blocks.map(b => { const r = b.el.getBoundingClientRect(); return [b, r.top - b.y, r.height]; });
  const tops = sections.map(s => s.getBoundingClientRect().top);
  for (const [b, top, h] of seen) {
    let x = 0, y = 0, o = 1;
    if (!calm.matches) {
      const enter = b.leave ? 1 : ease(Math.max(unit((H - top) / (H * .24)), unit(1 - left / 160)));
      const exit = ease(unit((top + h - 68) / (b.leave ? h * .92 : Math.min(h, H * .2))));
      const side = b.dir === 'left' ? -1 : b.dir === 'right' ? 1 : 0;
      x = side * far * (b.leave ? 1.6 : 1) * Math.max(1 - enter, 1 - exit);
      y = side ? 0 : 60 * (1 - enter) - 40 * (1 - exit);
      o = Math.min(enter, exit);
    }
    b.y = y;
    b.el.style.transform = x || y ? `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)` : 'none';
    b.el.style.opacity = o.toFixed(3);
  }
  topName.classList.toggle('show', bigName.getBoundingClientRect().bottom < topName.closest('header').offsetHeight + 10);
  let now = sections[0].id;
  tops.forEach((t, i) => { if (t < H * .45) now = sections[i].id; });
  if (left < 20) now = sections.at(-1).id;
  for (const a of links) a.hash === '#' + now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
}

function frame() { paintTrail(); leanPortrait(); moveBlocks(); requestAnimationFrame(frame); }
frame();
