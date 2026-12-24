const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
// Winter photos (.wf-img) join the lightbox only while they are visible.
const allImgs = [...document.querySelectorAll('.wf-img, .gal-img')];
let galImgs = allImgs;
let lbCur = 0, lbOpener = null;
function lbGo(n) {
  lbCur = (n + galImgs.length) % galImgs.length;
  const im = galImgs[lbCur];
  lbImg.src = im.srcset ? im.srcset.split(',').pop().trim().split(' ')[0] : im.src;   // largest candidate
  lbImg.alt = im.alt;
  document.getElementById('lb-count').textContent = (lbCur + 1) + ' / ' + galImgs.length;
}
function lbOpen(img) {
  galImgs = allImgs.filter(i => i.offsetParent !== null);
  lbOpener = document.activeElement;
  lbGo(galImgs.indexOf(img)); lb.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lb-close').focus();
}
function lbClose() {
  lb.hidden = true; document.body.style.overflow = '';
  if (lbOpener) lbOpener.focus();
}
allImgs.forEach(img => {
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  img.addEventListener('click', () => lbOpen(img));
  img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lbOpen(img); } });
});
lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
document.getElementById('lb-close').onclick = lbClose;
document.getElementById('lb-prev').onclick = e => { e.stopPropagation(); lbGo(lbCur - 1); };
document.getElementById('lb-next').onclick = e => { e.stopPropagation(); lbGo(lbCur + 1); };
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'ArrowRight') lbGo(lbCur + 1);
  if (e.key === 'ArrowLeft') lbGo(lbCur - 1);
  if (e.key === 'Escape') lbClose();
});

// Map click-to-load: inject the OSM iframe only after explicit consent.
const mapLoad = document.getElementById('map-load');
if (mapLoad) mapLoad.addEventListener('click', () => {
  const wrap = document.getElementById('map-consent');
  const f = document.createElement('iframe');
  f.loading = 'lazy';
  f.title = 'Karte: folio Papeterie, Kurze Geismarstraße 32, Göttingen';
  f.src = 'https://www.openstreetmap.org/export/embed.html?bbox=9.93496%2C51.529961%2C9.94096%2C51.533561000000006&layer=mapnik&marker=51.531761%2C9.93796';
  f.allowFullscreen = true;
  wrap.replaceWith(f);
});

// One-time privacy notice (no cookies set; dismissal stored in localStorage — functional, exempt).
if (!localStorage.getItem('folio-privacy-ack')) {
  const b = document.createElement('div');
  b.className = 'privacy-banner';
  b.innerHTML = 'Diese Website verwendet keine Cookies und kein Tracking. Schriften und Symbole werden lokal geladen, die Karte erst auf Klick. <a href="datenschutz.html">Datenschutz</a> <button type="button" id="privacy-ok">Verstanden</button>';
  document.body.appendChild(b);
  document.getElementById('privacy-ok').addEventListener('click', () => {
    localStorage.setItem('folio-privacy-ack', '1');
    b.remove();
  });
}
