(() => {
  'use strict';
  const {kavanoz, kacis, az} = window.Kavanoz;
  const B = window.Bulut;
  const [kement, ...digerStatik] = window.OYUNLAR;
  const adres = o => 'oyun.html?id=' + encodeURIComponent(o.id) + '&oyna=1';
  const yap = (etiket, sinif) => { const e = document.createElement(etiket); e.className = sinif; return e; };
  function acilir(bag, j) {
    bag.addEventListener('click', e => {
      if (az.matches || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); j.classList.add('acik');
      setTimeout(() => location.href = bag.href, 380);
    });
  }
  /* Geri tuşuyla dönülünce kapaklar yerine oturur. */
  addEventListener('pageshow', () => document.querySelectorAll('.acik').forEach(j => j.classList.remove('acik')));

  const kose = document.getElementById('baskose');
  const raf = document.getElementById('alt');
  const ipucu = yap('p', 'ipucu');
  ipucu.textContent = 'Camda ' + (matchMedia('(pointer: coarse)').matches ? 'parmağını' : 'imlecini') + ' gezdir, bir düğüm at.';
  /* Hareket azaltılmışsa böcek durur; yapılamayacak şeyi isteme. */
  const ipucuAyari = () => ipucu.hidden = az.matches;
  ipucuAyari(); az.addEventListener('change', ipucuAyari);

  /* Büyük kavanoz: panelden seçilen oyun; seçim yoksa en yeni onaylı oyun; hiçbiri yoksa Kement. */
  function sec(bulut, ayar) {
    const hepsi = [...bulut, kement, ...digerStatik];
    let bas = null;
    if (ayar === 'kement') bas = kement;
    else if (ayar) bas = bulut.find(o => o.id === 'b-' + ayar) || null;
    if (!bas) bas = bulut[0] || kement;
    return {bas, kalan: hepsi.filter(o => o !== bas)};
  }
  let diger = [];
  const dar = matchMedia('(max-width: 820px)');
  const kapak = `<div class="dizi"><svg class="devrik" viewBox="58 30 188 74" aria-hidden="true">
      <defs><pattern id="devrikp" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><rect width="18" height="18" fill="#f4f1ea"/><rect width="9" height="18" fill="#d29410" opacity=".66"/><rect width="18" height="9" fill="#d29410" opacity=".66"/></pattern></defs>
      <path d="M80 50 C100 34 200 34 220 50 L240 96 Q225 108 208 97 Q190 108 170 99 Q152 108 132 99 Q112 108 94 98 Q76 108 62 95 Z" fill="url(#devrikp)"/>
      <path d="M80 50 C100 34 200 34 220 50 L225 62 C180 52 120 52 75 62 Z" fill="#fff" opacity=".16"/>
      <path d="M74 64 C120 76 182 76 226 64 C246 72 240 92 214 98" stroke="#e9c88f" stroke-width="5" fill="none" stroke-linecap="round"/></svg><div class="tahta"></div></div>`;
  function diz() {
    raf.textContent = '';
    if (!diger.length) { raf.innerHTML = kapak; return; }
    const n = dar.matches ? 2 : 4;
    for (let i = 0; i < diger.length; i += n) {
      const dizi = yap('div', 'dizi');
      diger.slice(i, i + n).forEach(o => {
        const a = yap('a', 'goz'), j = kavanoz(o), ad = document.createElement('span');
        ad.textContent = o.ad; a.href = adres(o); a.append(j, ad); acilir(a, j); dizi.append(a);
      });
      dizi.append(yap('div', 'tahta')); raf.append(dizi);
    }
  }
  dar.addEventListener('change', diz);

  let cizildi = false;
  function koseCiz(bas) {
    kose.textContent = '';
    kose.classList.toggle('ilk', !cizildi); cizildi = true;
    const sahip = yap('div', 'sahip'), jar = kavanoz(bas);
    sahip.append(jar);
    /* Kapağa ya da etikete dokunmak da oyunu açar; camın içi oyuna aittir. */
    ['ust-ac', 'etiket-ac'].forEach(s => {
      const a = yap('a', 'ac ' + s); a.href = adres(bas); a.tabIndex = -1; a.setAttribute('aria-hidden', 'true');
      acilir(a, jar); sahip.append(a);
    });
    const kunye = yap('div', 'kunye');
    const alt = bas.bulut ? kacis(bas.tur) + ' · yapan: ' + kacis(bas.yapan) : kacis(bas.tur) + ' · ' + kacis(bas.cihaz);
    kunye.innerHTML = `<h2 id="basAd">${kacis(bas.ad)}</h2><p class="tur">${alt}</p>
      <p class="ozet">${kacis(bas.ozet)}</p>
      <div class="eylem"><a class="dugme" href="${adres(bas)}">Kapağı aç</a></div>`;
    acilir(kunye.querySelector('.dugme'), jar);
    const boslar = yap('div', 'boslar');
    const not = yap('a', 'not'); not.href = 'gonder.html'; not.textContent = 'Sıradaki oyun buraya';
    boslar.append(not, kavanoz(null), kavanoz(null), kavanoz(null));
    kose.append(sahip, kunye, boslar, yap('div', 'tahta'));
    /* Düğüm ipucu yalnız ateşböceğinin yaşadığı kavanozda anlamlıdır. */
    if (bas.bulut) ipucu.hidden = true; else ipucuAyari();
    kose.append(ipucu);
  }
  function ciz(veri) {
    const s = sec(veri ? veri.bulut : [], veri ? veri.ayar : '');
    diger = s.kalan; koseCiz(s.bas); diz();
  }

  /* Onaylanan topluluk oyunları ve büyük kavanoz seçimi buluttan gelir. Bağlantı yoksa Kement tek başına kalır. */
  const veri = B && B.hazir
    ? Promise.all([B.onayli(), B.ayar()]).then(([l, a]) => ({bulut: l.map(B.haritala), ayar: a})).catch(() => null)
    : Promise.resolve(null);
  Promise.race([veri, new Promise(r => setTimeout(() => r('zaman'), 1500))]).then(v => {
    ciz(v === 'zaman' ? null : v);
    if (v === 'zaman') veri.then(g => { if (g) ciz(g); });
  });
})();
