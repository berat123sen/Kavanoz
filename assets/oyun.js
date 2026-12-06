(async () => {
  'use strict';
  const {kavanoz, kacis} = window.Kavanoz;
  const $ = id => document.getElementById(id);
  const sorgu = new URLSearchParams(location.search), id = sorgu.get('id');
  let o = window.OYUNLAR.find(x => x.id === id), html = null;
  if (!o && id && id.startsWith('b-') && window.Bulut && window.Bulut.hazir) {
    try { const r = await window.Bulut.tek(id.slice(2)); if (r) { o = window.Bulut.haritala(r); html = r.html; } } catch (e) {}
  }
  if (!o) { $('kayip').hidden = false; $('kayip').prepend(kavanoz(null)); return; }

  const yol = `oyunlar/${encodeURIComponent(o.id)}/index.html`;
  document.title = `${o.ad} · Kavanoz`;
  $('oyun').hidden = false;
  $('ad').textContent = o.ad;
  $('tur').textContent = o.tur;
  const liste = a => a.map(([b, m]) => `<dt>${kacis(b)}</dt><dd>${kacis(m)}</dd>`).join('');
  if (o.bulut) {
    /* Topluluk oyunu: kapalı kutuda çalışır, kendi nasıl-oynanır bilgisi yoktur. */
    $('ayri').hidden = true; $('nasilK').hidden = true; $('kontrolK').hidden = true; $('notlarK').hidden = true; $('hakkinda').hidden = false;
    $('hakAciklama').textContent = o.ozet; $('hakYapan').textContent = o.yapan;
  } else {
    $('ayri').href = yol;
    $('nasil').innerHTML = liste(o.nasil);
    $('kontrol').innerHTML = liste(o.kontroller);
    $('notlar').innerHTML = o.notlar.map(([t, m]) => `<li><b>${kacis(t)}</b>${kacis(m)}</li>`).join('');
  }

  const sahne = $('sahne'), perde = $('perde');
  const jar = kavanoz(o); perde.prepend(jar);
  let cerceve = null;
  function yukle() {
    if (html !== null) cerceve.srcdoc = window.Bulut.kutu(html); else cerceve.src = yol;
  }
  function baslat() {
    if (cerceve) { cerceve.focus(); return; }
    cerceve = document.createElement('iframe');
    cerceve.title = o.ad + ' oyunu';
    if (html !== null) cerceve.sandbox = 'allow-scripts allow-pointer-lock';
    cerceve.allow = 'fullscreen; autoplay';
    cerceve.addEventListener('load', () => { perde.hidden = true; cerceve.focus(); }, {once: true});
    $('oyna').textContent = 'Açılıyor…'; $('oyna').disabled = true;
    yukle();
    sahne.prepend(cerceve);
    perde.style.zIndex = 1;
    $('bastan').hidden = false;
  }
  /* Raftan "Kapağı aç" ile gelindiyse kapak açık durur ve oyun hemen yüklenir. */
  if (sorgu.get('oyna')) { jar.classList.add('acik'); baslat(); }
  addEventListener('pageshow', e => { if (e.persisted && cerceve) cerceve.focus(); });
  $('oyna').addEventListener('click', () => { jar.classList.add('acik'); baslat(); });
  $('bastan').addEventListener('click', () => { yukle(); cerceve.addEventListener('load', () => cerceve.focus(), {once: true}); });

  /* Gerçek tam ekran yoksa (iPhone) sahne pencereyi kaplar. */
  function buyut(a) {
    sahne.classList.toggle('buyuk', a); $('kucult').hidden = !a;
    document.body.style.overflow = a ? 'hidden' : '';
    if (cerceve) cerceve.focus();
  }
  $('tam').addEventListener('click', () => {
    baslat();
    if (sahne.requestFullscreen) sahne.requestFullscreen().then(() => cerceve.focus()).catch(() => buyut(true));
    else buyut(true);
  });
  $('kucult').addEventListener('click', () => buyut(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && sahne.classList.contains('buyuk')) buyut(false); });
})();
