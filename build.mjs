// Turns src/ into a plain static site in docs/. No dependencies. Run: node build.mjs
import { mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { me, about, jobs, skills, awards, totals } from './src/content.mjs';
import { icons, hexagon, portraitClip } from './src/shapes.mjs';

const OUT = new URL('./docs/', import.meta.url);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const each = (items, fn) => items.map(fn).join('\n');

const HEX = 'M24 3 44 14.5v23L24 49 4 37.5v-23z';
const nav = ['Home', 'About', 'Experience', 'Skills', 'Achievements', 'Contact'];
const navLinks = nav.map(n => `<a href="#${n.toLowerCase()}">${n}</a>`).join('');
const hexLink = (href, label, icon) => `<a class="hexlink" href="${esc(href)}" aria-label="${label}"><svg viewBox="0 0 48 52" aria-hidden="true"><path class="tile" d="${HEX}"/><path class="mark" transform="translate(14 16) scale(.835)" d="${icons[icon]}"/></svg></a>`;
const github = hexLink(me.github, 'GitHub', 'github');
const linkedin = hexLink(me.linkedin, 'LinkedIn', 'linkedin');
const letters = [...me.name].map((ch, i) => `<span class="up" aria-hidden="true" style="animation-delay:${(.25 + i * .06).toFixed(2)}s">${esc(ch)}</span>`).join('');

const job = j => `<article class="split job">
<div data-move="left"><div class="stay"><h3>${esc(j.title)}</h3><p>${esc(j.org)}</p><p class="soft">${esc(j.when)}</p></div></div>
<div class="rail">
${each(j.topics, ([name, items]) => `<div class="topic">
<svg class="dot" viewBox="0 0 18 20" aria-hidden="true"><path d="M9 0l9 5v10l-9 5-9-5V5z"/></svg>
<h4 data-move="right">${esc(name)}</h4>
<div class="items">
${each(items, ([t, line]) => `<div data-move="right"><h5>${esc(t)}</h5><p>${esc(line)}</p></div>`)}
</div>
</div>`)}
</div>
</article>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(me.name)}, ${esc(me.role)}</title>
<meta name="description" content="${esc(me.intro)}">
<meta property="og:title" content="${esc(me.name)}, ${esc(me.role)}">
<meta property="og:description" content="${esc(me.intro)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#1b2029">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap">
<link rel="stylesheet" href="style.css">
<script>document.documentElement.classList.add('js');try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch{}</script>
<script src="script.js" defer></script>
</head>
<body>
<a class="skip" href="#about">Skip to content</a>
<canvas id="trail" aria-hidden="true"></canvas>

<header>
<div class="bar">
<a class="name" href="#home">Naveen <span>S</span></a>
<div class="tools">
<nav class="wide" aria-label="Main">${navLinks}</nav>
<button id="theme" type="button" aria-label="Switch to light"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button>
<button id="menu" type="button" aria-expanded="false" aria-controls="drawer">Menu</button>
</div>
</div>
<nav id="drawer" aria-label="Menu" hidden>${navLinks}</nav>
</header>

<main>
<section id="home">
<div class="hello" data-leave="left">
<h1><span class="line small"><span class="up" style="animation-delay:.1s">Hello, <em>I’m</em></span></span> <span class="line big"><span class="sr">${esc(me.name)}</span>${letters}</span></h1>
<p class="line small role"><span class="up" style="animation-delay:.75s">${esc(me.role)}</span></p>
<p class="rise soft intro" style="animation-delay:1s">${esc(me.intro)}</p>
<p class="rise actions" style="animation-delay:1.15s"><a class="btn solid" href="${esc(me.resume)}" download>Download resume<svg class="drop" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg></a><a class="btn" href="#contact">Let’s talk</a></p>
<div class="rise links" style="animation-delay:1.3s">${github}${linkedin}${hexLink('mailto:' + me.email, 'Email', 'mail')}</div>
</div>
<div class="portrait" data-leave="right">
<svg viewBox="238 66 568 704" role="img" aria-label="Naveen in round glasses and a blue shirt, in front of a green hexagon">
<defs><clipPath id="cut"><path d="${portraitClip}"/></clipPath></defs>
<g id="hex"><path class="hexin" d="${hexagon}"/></g>
<g clip-path="url(#cut)"><g id="pic"><image class="picin" href="assets/naveen.webp" width="800" height="800"/></g></g>
</svg>
</div>
</section>

<section id="about" class="split">
<h2 data-move="left">About</h2>
<div>
<p class="lead" data-move="right">${esc(about.lead)}</p>
<p class="soft more" data-move="right">${esc(about.more)}</p>
<div class="study" data-move="right"><h3>Education</h3><p><strong>${esc(about.degree)}</strong></p><p class="soft">${esc(about.college)}</p></div>
</div>
</section>

<section id="experience">
<h2 data-move="left">Experience</h2>
${each(jobs, job)}
</section>

<section id="skills">
<h2 data-move="left">Skills</h2>
<dl class="skills">
${each(skills, ([k, v]) => `<div data-move="up"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}
</dl>
</section>

<section id="achievements">
<h2 data-move="left">Achievements</h2>
<div class="awards">
${each(awards, ([a, by]) => `<div data-move="up"><svg viewBox="0 0 48 52" width="44" height="48" aria-hidden="true"><path class="tile" d="${HEX}"/><path class="cup" d="M17 16h14v7a7 7 0 0 1-14 0zM24 30v5m-6 1h12M17 18h-4c0 4 1 6 4.5 7M31 18h4c0 4-1 6-4.5 7"/></svg><h3>${esc(a)}</h3><p class="soft">${esc(by)}</p></div>`)}
</div>
<dl class="totals">
${each(totals, ([n, what]) => `<div data-move="up"><dt>${esc(what)}</dt><dd>${esc(n)}</dd></div>`)}
</dl>
</section>

<section id="contact">
<h2 data-move="left">Let’s <em>talk</em></h2>
<div class="reach" data-move="up"><p><a href="mailto:${esc(me.email)}">${esc(me.email)}</a><a href="tel:${me.phone.replace(/[^+\d]/g, '')}">${esc(me.phone)}</a></p><div class="links">${github}${linkedin}</div></div>
</section>
</main>
</body>
</html>
`;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(new URL('./src/assets/', import.meta.url), new URL('assets/', OUT), { recursive: true });
for (const f of ['style.css', 'script.js']) cpSync(new URL(`./src/${f}`, import.meta.url), new URL(f, OUT));
writeFileSync(new URL('.nojekyll', OUT), '');
writeFileSync(new URL('index.html', OUT), html);
console.log('Built the site into docs/');
