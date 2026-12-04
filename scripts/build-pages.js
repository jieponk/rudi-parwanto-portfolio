// Generates /links/index.html, /video/index.html and /404.html with the shared VS Code × macOS chrome.
// Run: node scripts/build-pages.js  (also part of `npm run build`).
'use strict';
const fs = require('fs');
const path = require('path');
const { chrome, themeBoot, bodyOpen, headIcons, OG_IMAGE, svg, siteConfigSource, siteConfigTag } = require('./chrome');
const ROOT = path.resolve(__dirname, '..');
const V = '20261116a';

const I = {
  home: '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/>',
  book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  camera: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/>',
  phone: '<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="6" r="2"/><path d="M6 7v10M18 8c0 5-5 5-10.5 9"/>',
  arrow: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="M19 12H5m0 0 6-6m-6 6 6 6"/>',
  download: '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'
};
const ic = k => svg(I[k]);

function page({ title, description, canonical, robots, frame, body, extraCss = '', social = false }) {
  const og = social ? `<meta property="og:type" content="profile"><meta property="og:site_name" content="Rudi Parwanto Portfolio"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${OG_IMAGE}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="id_ID"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${OG_IMAGE}">` : '';
  return `<!doctype html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">`
    + `<title>${title}</title><meta name="description" content="${description}">${canonical ? `<link rel="canonical" href="${canonical}">` : ''}${robots ? `<meta name="robots" content="${robots}">` : ''}`
    + `<meta name="theme-color" content="#1f1f1f">${headIcons}${og || ''}${themeBoot}`
    + `<link rel="stylesheet" href="/vscode.css?v=${V}">${extraCss}</head>${bodyOpen}${frame.head}${body}${frame.foot}`
    + `<script src="/site-chrome.js?v=${V}"></script>${siteConfigTag()}<script src="/music.js?v=${V}"></script></body></html>\n`;
}

// ---------- /links ----------
const links = [
  ['/', 'home', 'Portfolio', 'Experience, projects & skills', false],
  ['/blog/', 'book', 'Blog', 'Notes, workflow & e-commerce', false],
  ['/video/', 'film', 'Video', 'Tonton & download video', false],
  ['https://www.instagram.com/rudi_parwanto/', 'camera', 'Instagram', '@rudi_parwanto', true],
  ['https://wa.me/6285799776565', 'phone', 'WhatsApp', '+62 857 9977 6565', true],
  ['mailto:jieponk@gmail.com', 'mail', 'Email', 'jieponk@gmail.com', false],
  ['https://www.linkedin.com/in/rudiparwanto/', 'brief', 'LinkedIn', 'Rudi Parwanto', true],
  ['https://github.com/jieponk', 'branch', 'GitHub', '@jieponk · code & projects', true],
  ['https://www.facebook.com/rudi.parwanto.2025', 'people', 'Facebook', 'Rudi Parwanto', true]
];
const linkCards = links.map(([href, icon, name, sub, ext]) =>
  `<a class="link-card" href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}><span class="link-icon">${ic(icon)}</span><span class="link-text"><b>${name}</b><small>${sub}</small></span><span class="arrow">${ic('arrow')}</span></a>`).join('');

const linksBody = `<div class="links-content">
<section class="profile-card" aria-labelledby="profile-name">
  <img class="links-avatar" src="/assets/foto-profil.webp" alt="Rudi Parwanto" width="112" height="112" fetchpriority="high">
  <div><p class="eyebrow">// personal hub</p><h1 id="profile-name">Rudi Parwanto</h1><p class="role">E-Commerce Specialist · Jakarta</p>
  <span class="pill"><span class="online-dot" aria-hidden="true"></span>Available Online</span></div>
</section>
<section class="link-section" aria-labelledby="connect-title">
  <h2 class="section-title" id="connect-title">// Connect &amp; Explore</h2>
  <div class="link-grid">${linkCards}</div>
</section>
<section class="shop-card" aria-labelledby="shop-title">
  <div class="shop-copy"><p class="eyebrow">// camera &amp; gear</p><h2 id="shop-title">Cari Kamera &amp; Gear?</h2><p>Temukan kamera, lensa, dan perlengkapan pilihan di Aneka Foto.</p></div>
  <a class="btn btn-primary" href="https://shopee.co.id/anekafoto" target="_blank" rel="noopener noreferrer">${ic('bag')}<span>Belanja di Aneka Foto</span></a>
</section>
</div>`;

fs.writeFileSync(path.join(ROOT, 'links', 'index.html'), page({
  title: 'Links — Rudi Parwanto',
  description: 'Semua link resmi Rudi Parwanto — portfolio, blog, GitHub, LinkedIn, WhatsApp, email, dan toko Aneka Foto.',
  social: true,
  canonical: 'https://masrudi.site/links/',
  frame: chrome({ section: 'links', app: 'Links Studio', crumbs: ['cv-portfolio', 'links'] }),
  body: linksBody,
  extraCss: `<link rel="stylesheet" href="/links/links.css?v=${V}">`
}));

// ---------- /video ----------
// Video list comes from content/settings/videos.json (editable in /admin → Pengaturan → Video).
const escHtml = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function readVideos() {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'settings', 'videos.json'), 'utf8'));
    return (Array.isArray(data.videos) ? data.videos : []).filter(v => v && v.title && v.file);
  } catch (e) { return []; }
}
function fileNameOf(url) {
  try { return decodeURIComponent(new URL(url, 'https://masrudi.site').pathname.split('/').pop()) || 'video.mp4'; }
  catch (e) { return 'video.mp4'; }
}
const isSameSite = url => url.startsWith('/') && !url.startsWith('//');
const videos = readVideos().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
const videoCards = videos.map((v, i) => {
  const src = String(v.file);
  // The download attribute only works for files served from masrudi.site itself;
  // external links (R2, Drive, etc.) open in a new tab where the browser can save them.
  const dl = isSameSite(src)
    ? `<a class="btn btn-primary" href="${escHtml(src)}" download="${escHtml(fileNameOf(src))}">${ic('download')}<span>Download</span></a>`
    : `<a class="btn btn-primary" href="${escHtml(src)}" target="_blank" rel="noopener noreferrer">${ic('external')}<span>Download</span></a>`;
  const meta = [v.date, v.size].filter(Boolean).map(escHtml).join(' · ');
  return `<article class="video-card" aria-labelledby="video-${i}">
  <div class="video-frame"><video controls preload="metadata" playsinline${v.poster ? ` poster="${escHtml(v.poster)}"` : ''} src="${escHtml(src)}"></video></div>
  <div class="video-body"><h2 id="video-${i}">${escHtml(v.title)}</h2>${meta ? `<p class="video-meta">${meta}</p>` : ''}${v.description ? `<p class="video-desc">${escHtml(v.description)}</p>` : ''}
  <div class="video-actions">${dl}</div></div>
</article>`;
}).join('');
const videoEmpty = `<div class="video-empty">${ic('film')}<p>Belum ada video. Tambahkan lewat <a href="/admin/">/admin</a> → Pengaturan → Video.</p></div>`;

const videoBody = `<div class="links-content">
<section class="video-hero" aria-labelledby="video-title">
  <p class="eyebrow">// video downloads</p><h1 id="video-title">Video Mas Rudi</h1>
  <p class="role">Tonton langsung atau unduh video Rudi Parwanto secara gratis.</p>
</section>
<section class="link-section" aria-label="Daftar video">
  ${videos.length ? `<div class="video-grid">${videoCards}</div>` : videoEmpty}
</section>
</div>`;

fs.mkdirSync(path.join(ROOT, 'video'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'video', 'index.html'), page({
  title: 'Video — Rudi Parwanto',
  description: 'Tonton dan unduh video Rudi Parwanto.',
  social: true,
  canonical: 'https://masrudi.site/video/',
  frame: chrome({ section: 'video', app: 'Video Studio', crumbs: ['cv-portfolio', 'video'] }),
  body: videoBody,
  extraCss: `<link rel="stylesheet" href="/links/links.css?v=${V}"><link rel="stylesheet" href="/video/video.css?v=${V}">`
}));

// ---------- 404 ----------
const notFoundBody = `<div class="nf">
<pre class="nf-code" aria-hidden="true"><span class="c">// 404.html</span>
<span class="k">throw new</span> <span class="t">Error</span>(<span class="s">"File not found"</span>);</pre>
<h1 id="nf-title">404 — File Not Found</h1>
<p id="nf-msg">The page you’re looking for doesn’t exist or has been moved.</p>
<div class="nf-actions"><a class="btn btn-primary" href="/" id="nf-home">${ic('back')}<span>Return to Portfolio</span></a><a class="btn" href="/blog/">${ic('book')}<span>Open Blog</span></a></div>
</div>
<script>try{if(localStorage.getItem('rudi-language')==='id'){document.documentElement.lang='id';document.getElementById('nf-msg').textContent='Halaman yang kamu cari tidak ditemukan atau sudah dipindahkan.';document.querySelector('#nf-home span').textContent='Kembali ke Portofolio'}}catch(e){}</script>`;

fs.writeFileSync(path.join(ROOT, '404.html'), page({
  title: '404 — CV Studio',
  description: 'Page not found',
  robots: 'noindex',
  frame: chrome({ section: '404', app: 'CV Studio', crumbs: ['cv-portfolio'] }),
  body: notFoundBody,
  extraCss: `<link rel="stylesheet" href="/links/links.css?v=${V}">`
}));
// ---------- site-config.js (music settings from the CMS) ----------
fs.writeFileSync(path.join(ROOT, 'site-config.js'), siteConfigSource());
for (const rel of ['index.html', 'master/index.html']) {
  const f = path.join(ROOT, rel);
  let h = fs.readFileSync(f, 'utf8');
  const tag = siteConfigTag();
  if (/<script src="\/site-config\.js\?v=[a-f0-9]+"><\/script>/.test(h)) h = h.replace(/<script src="\/site-config\.js\?v=[a-f0-9]+"><\/script>/, tag);
  else h = h.replace(/(<script src="\/?music\.js)/, tag + '$1');
  fs.writeFileSync(f, h);
}
console.log('Built links/index.html, video/index.html, 404.html and site-config.js');
