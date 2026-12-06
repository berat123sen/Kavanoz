(() => {
  'use strict';
  const {kavanoz, kacis, az} = window.Kavanoz;
  const [bas, ...ilk] = window.OYUNLAR;
  const diger = [...ilk];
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
  const sahip = yap('div', 'sahip'), jar = kavanoz(bas);
  sahip.append(jar);
  /* Kapağa ya da etikete dokunmak da oyunu açar; camın içi ateşböceğinindir. */
  ['ust-ac', 'etiket-ac'].forEach(s => {
    const a = yap('a', 'ac ' + s); a.href = adres(bas); a.tabIndex = -1; a.setAttribute('aria-hidden', 'true');
    acilir(a, jar); sahip.append(a);
  });
  const kunye = yap('div', 'kunye');
  kunye.innerHTML = `<h2 id="basAd">${kacis(bas.ad)}</h2><p class="tur">${kacis(bas.tur)} · ${kacis(bas.cihaz)}</p>
    <p class="ozet">${kacis(bas.ozet)}</p>
    <div class="eylem"><a class="dugme" href="${adres(bas)}">Kapağı aç</a></div>`;
  acilir(kunye.querySelector('.dugme'), jar);
  const boslar = yap('div', 'boslar');
  const not = yap('a', 'not'); not.href = 'gonder.html'; not.textContent = 'Sıradaki oyun buraya';
  boslar.append(not, kavanoz(null), kavanoz(null), kavanoz(null));
  const ipucu = yap('p', 'ipucu'); ipucu.textContent = 'Camda ' + (matchMedia('(pointer: coarse)').matches ? 'parmağını' : 'imlecini') + ' gezdir, bir düğüm at.';
  /* Hareket azaltılmışsa böcek durur; yapılamayacak şeyi isteme. */
  const ipucuAyari = () => ipucu.hidden = az.matches;
  ipucuAyari(); az.addEventListener('change', ipucuAyari);
  kose.append(sahip, kunye, boslar, yap('div', 'tahta'), ipucu);

  /* Alt raflar: oyun yoksa yalnız bir kapak bekler; her tahtada görünen sütun sayısı kadar kavanoz durur. */
  const raf = document.getElementById('alt');
  const kapak = `<div class="dizi"><svg class="devrik" viewBox="58 30 188 74" aria-hidden="true">
      <defs><pattern id="devrikp" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><rect width="18" height="18" fill="#f4f1ea"/><rect width="9" height="18" fill="#d29410" opacity=".66"/><rect width="18" height="9" fill="#d29410" opacity=".66"/></pattern></defs>
      <path d="M80 50 C100 34 200 34 220 50 L240 96 Q225 108 208 97 Q190 108 170 99 Q152 108 132 99 Q112 108 94 98 Q76 108 62 95 Z" fill="url(#devrikp)"/>
      <path d="M80 50 C100 34 200 34 220 50 L225 62 C180 52 120 52 75 62 Z" fill="#fff" opacity=".16"/>
      <path d="M74 64 C120 76 182 76 226 64 C246 72 240 92 214 98" stroke="#e9c88f" stroke-width="5" fill="none" stroke-linecap="round"/></svg><div class="tahta"></div></div>`;
  const dar = matchMedia('(max-width: 820px)');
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
  diz(); dar.addEventListener('change', diz);

  /* Onaylanan topluluk oyunları buluttan gelir. Bağlantı yoksa raf olduğu gibi kalır. */
  if (window.Bulut && window.Bulut.hazir) {
    window.Bulut.onayli().then(l => { if (l.length) { diger.push(...l.map(window.Bulut.haritala)); diz(); } }).catch(() => {});
  }
})();
