// Turns src/ into a plain static site in docs/. No dependencies. Run: node build.mjs
import { mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { me, totals, agents, bugs, projects, resume } from './src/content.mjs';

const OUT = new URL('./docs/', import.meta.url);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const list = (items, cls = '') => `<ul${cls ? ` class="${cls}"` : ''}>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;

/* ---------- architecture diagrams ---------- */
const NW = 208, NH = 64, GX = 274, GY = 122, PAD = 6;
function diagram(p) {
  const pos = Object.fromEntries(Object.entries(p.nodes).map(([id, [, , c, r]]) => [id, { x: PAD + c * GX, y: PAD + r * GY, r }]));
  const w = Math.max(...Object.values(pos).map(n => n.x)) + NW + PAD;
  const h = Math.max(...Object.values(pos).map(n => n.y)) + NH + PAD;
  let paths = '', labels = '';
  for (const [a, b, label] of p.links) {
    const A = pos[a], B = pos[b];
    let x1, y1, x2, y2, d;
    if (A.r === B.r) {
      const right = B.x > A.x;
      x1 = right ? A.x + NW : A.x; x2 = right ? B.x : B.x + NW; y1 = y2 = A.y + NH / 2;
      d = `M${x1} ${y1}L${x2} ${y2}`;
    } else {
      const down = B.y > A.y;
      x1 = A.x + NW / 2; x2 = B.x + NW / 2; y1 = down ? A.y + NH : A.y; y2 = down ? B.y : B.y + NH;
      const m = (y1 + y2) / 2;
      d = `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`;
    }
    paths += `<path d="${d}"/><circle cx="${x2}" cy="${y2}" r="5"/>`;
    if (label) labels += `<text class="lab" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 5}">${esc(label)}</text>`;
  }
  const boxes = Object.entries(p.nodes).map(([id, [t, note, , , open]]) => {
    const { x, y } = pos[id], cx = x + NW / 2;
    return `<g${open ? ' class="open"' : ''}><rect x="${x}" y="${y}" width="${NW}" height="${NH}" rx="4"/><text class="t" x="${cx}" y="${y + (note ? 28 : 38)}">${esc(t)}</text>${note ? `<text class="n" x="${cx}" y="${y + 48}">${esc(note)}</text>` : ''}</g>`;
  }).join('');
  const alt = p.links.map(([a, b]) => `${p.nodes[a][0]} to ${p.nodes[b][0]}`).join(', ');
  return `<figure class="diagram"><div class="scroll" tabindex="0" role="group" aria-label="Architecture diagram"><svg viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.15)}px" role="img" aria-label="${esc(p.title)}. Links: ${esc(alt)}.">${boxes}<g class="thread">${paths}</g>${labels}</svg></div><figcaption>${esc(p.caption)}</figcaption></figure>`;
}

/* ---------- shared page frame ---------- */
function page({ file, title, desc, body, root = '', here = '', cls = '' }) {
  const nav = [['Work', 'work.html'], ['Resume', 'resume.html'], ['About', 'index.html#about'], ['Contact', '#contact']];
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#e2bd48">
<link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;600;700&family=Instrument+Sans:wght@400;500;600&display=swap">
<link rel="stylesheet" href="${root}style.css">
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<header class="top band">
<a class="name" href="${root}index.html">${esc(me.name)}</a>
<nav aria-label="Main">${nav.map(([t, h]) => `<a href="${h[0] === '#' ? h : root + h}"${t === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
</header>
<main id="main">
${body}
</main>
<footer id="contact" class="band contact">
<div>
<h2>Have a backend to build, or a workflow an agent could run?</h2>
<p>Email is the quickest way to reach me. I’m in ${esc(me.place)}.</p>
</div>
<div class="reach">
<a class="mail" href="mailto:${me.email}">${esc(me.email)}</a>
<p><a href="${me.linkedin}">LinkedIn</a>${me.github ? `<a href="${esc(me.github)}">GitHub</a>` : ''}<a href="${root}resume.html">Resume</a></p>
</div>
</footer>
</body>
</html>
`;
  writeFileSync(new URL(file, OUT), html);
}

const rows = (items, root = '') => `<ol class="rows">${items.map(p => `<li><a href="${root}projects/${p.slug}.html"><span class="when">${esc(p.when)}</span><span class="what"><strong>${esc(p.title)}</strong><span>${esc(p.line)}</span></span><svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></a></li>`).join('')}</ol>`;

/* ---------- build ---------- */
rmSync(OUT, { recursive: true, force: true });
mkdirSync(new URL('projects/', OUT), { recursive: true });
cpSync(new URL('./src/assets/', import.meta.url), new URL('assets/', OUT), { recursive: true });
cpSync(new URL('./src/style.css', import.meta.url), new URL('style.css', OUT));
writeFileSync(new URL('.nojekyll', OUT), '');

const lead = projects[0];

page({
  file: 'index.html', cls: 'home',
  title: `${me.name}, software engineer`,
  desc: 'Software engineer in Chennai building Java backends, and AI agents that debug and test them.',
  body: `<section class="hero">
<div class="say">
<h1>I’m Naveen. I build Java backends, and AI agents that debug and test them.</h1>
<p>Software engineer at FourKites in Chennai, working on the user, company and location services behind a logistics platform.</p>
<p class="acts"><a class="btn" href="work.html">See my work</a><a class="btn line" href="resume.html">Read my resume</a></p>
</div>
<img src="assets/naveen-garden.webp" width="2000" height="1125" alt="Naveen in a mustard polo shirt, sitting on a carved driftwood bench in front of large green leaves" fetchpriority="high">
</section>

<section class="band totals" aria-label="Work in numbers">
<dl>${totals.map(([n, t]) => `<div><dt>${esc(t)}</dt><dd>${n}</dd></div>`).join('')}</dl>
<p>At FourKites, July 2024 to December 2026</p>
</section>

<section class="band lead">
<div>
<h2>${esc(lead.title)}</h2>
<p>${esc(lead.need)}</p>
<p>I built the evaluation suite, rewrote every tool description as a contract, and designed access so that an unknown scope is refused.</p>
<p><a class="btn" href="projects/${lead.slug}.html">Read the case study</a></p>
</div>
${diagram(lead)}
</section>

<section class="band">
<div class="split"><h2>More projects</h2><p><a href="work.html">See all ${projects.length}</a></p></div>
${rows(projects.slice(1, 5))}
</section>

<section class="band agents">
<h2>Agents I built so engineers don’t have to do it by hand</h2>
<ol>${agents.map(([i, n, o]) => `<li><span>${esc(i)}</span><strong>${esc(n)}</strong><span>${esc(o)}</span></li>`).join('')}</ol>
</section>

<section class="band">
<h2>What changed after</h2>
<div class="change">
<div><h3>Deployment time</h3>
<p class="bar"><i style="width:100%"></i><b>45 min</b></p><p class="bar now"><i style="width:17.8%"></i><b>8 min</b></p></div>
<div><h3>Automated test coverage, Tier-1 services</h3>
<p class="bar"><i style="width:10%"></i><b>10%</b></p><p class="bar now"><i style="width:97%"></i><b>97%</b></p></div>
</div>
<dl class="facts">
<div><dt>events a second through a Kafka streaming platform</dt><dd>100K+</dd></div>
<div><dt>better API performance, from caching, query tuning and async work</dt><dd>75%</dd></div>
<div><dt>of production search data migrated with zero downtime</dt><dd>10TB+</dd></div>
</dl>
</section>

<section class="band bugs">
<h2>Bugs worth retelling</h2>
<p>Six of the root causes I’ve tracked down. Guess first, then open one.</p>
<div>${bugs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</section>

<section id="about" class="about">
<img src="assets/naveen-mono.webp" width="923" height="2000" loading="lazy" alt="Black and white portrait of Naveen in sunglasses and a denim shirt, looking to the side">
<div>
<h2>About me</h2>
<p>I joined FourKites as a full-stack intern in June 2023 and became a software engineer a year later. I’m backend-focused, and I also work on frontend, data and deployment.</p>
<p>I like taking a feature all the way: the design document, the code, the tests and the rollout. I also mentor interns, and help them ship production code in their first few weeks.</p>
<h3>Education</h3>
<p>${resume.education.map(esc).join('<br>')}</p>
<h3>Hackathons</h3>
<ul>${resume.awards.map(([a, b]) => `<li><strong>${esc(a)}</strong><br>${esc(b)}</li>`).join('')}</ul>
</div>
</section>`,
});

page({
  file: 'work.html', here: 'Work',
  title: `Work, ${me.name}`, desc: `${projects.length} projects in backend, AI, security and platform engineering by ${me.name}.`,
  body: `<section class="band head"><h1>Ten projects, from first design to rollout</h1><p>Each one covers the need, what I built, how the pieces fit and why I chose it that way. Systems are described by what they do.</p></section>
<section class="band">${rows(projects)}</section>`,
});

projects.forEach((p, i) => {
  const next = projects[(i + 1) % projects.length];
  page({
    file: `projects/${p.slug}.html`, root: '../', here: 'Work',
    title: `${p.title}, ${me.name}`, desc: p.line,
    body: `<article>
<section class="band head"><p><a href="../work.html">All work</a></p><h1>${esc(p.title)}</h1><p>${esc(p.line)}</p>
<dl><div><dt>When</dt><dd>${esc(p.when)}</dd></div><div><dt>Status</dt><dd>${esc(p.status)}</dd></div><div><dt>Built with</dt><dd>${p.tech.map(esc).join(', ')}</dd></div></dl></section>
<section class="band need"><h2>The need</h2><p>${esc(p.need)}</p></section>
<section class="band draw"><h2>How it fits together</h2>${diagram(p)}</section>
<section class="band two"><div><h2>${p.slug === 'identity-platform' ? 'What I designed' : 'What I built'}</h2>${list(p.built, 'big')}</div><div><h2>Why I did it this way</h2>${list(p.choices, 'big')}</div></section>
</article>
<a class="band next" href="${next.slug}.html"><span>Next project</span><strong>${esc(next.title)}</strong></a>`,
  });
});

page({
  file: 'resume.html', here: 'Resume', cls: 'cv',
  title: `Resume, ${me.name}`, desc: `Resume of ${me.name}: ${me.role}.`,
  body: `<section class="band head"><img src="assets/naveen-formal.jpg" width="263" height="350" alt="Portrait of Naveen in glasses and a blue shirt"><div><h1>${esc(me.name)}</h1><p>${esc(me.role)}<br>${esc(me.place)}</p><p class="only-print">${esc(me.email)}, ${esc(me.linkedin.replace('https://www.', ''))}</p><button class="btn" type="button" onclick="print()">Print or save as PDF</button></div></section>
<div class="band sheet">
<section><h2>Summary</h2><p>${esc(resume.summary)}</p></section>
<section><h2>Experience</h2><div>${resume.jobs.map(j => `<article><h3>${esc(j.title)}</h3><p class="org">${esc(j.org)}, ${esc(j.when)}</p>${j.groups.map(([t, b]) => (t ? `<h4>${esc(t)}</h4>` : '') + list(b)).join('')}</article>`).join('')}</div></section>
<section><h2>Skills</h2><dl>${resume.skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
<section><h2>Education</h2><p><strong>${esc(resume.education[0])}</strong><br>${esc(resume.education[1])}<br>${esc(resume.education[2])}</p></section>
<section><h2>Hackathons and awards</h2><ul>${resume.awards.map(([a, b]) => `<li><strong>${esc(a)}</strong>, ${esc(b)}</li>`).join('')}</ul></section>
</div>`,
});

console.log(`Built ${projects.length + 3} pages into docs/`);
