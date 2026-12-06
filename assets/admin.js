(() => {
  'use strict';
  const $ = id => document.getElementById(id), B = window.Bulut;
  const kac = window.Kavanoz.kacis;
  let token = sessionStorage.getItem('kavanoz-yon') || '', secim = '', adlar = {};
  const ileti = (m, t) => { const k = $('durum'); k.hidden = !m; k.className = 'durum ' + (t || 'bilgi'); k.textContent = m || ''; };
  if (!B.hazir) { $('girisK').hidden = true; ileti('Bağlantı ayarı (ayarlar.js) boş.', 'hata'); return; }

  function goster() { $('girisK').hidden = !!token; $('panel').hidden = !token; if (token) yukle(); }
  $('giris').addEventListener('submit', async e => {
    e.preventDefault(); ileti('Giriş yapılıyor…');
    try { token = await B.giris($('eposta').value.trim(), $('sifre').value); sessionStorage.setItem('kavanoz-yon', token); $('sifre').value = ''; ileti(''); goster(); }
    catch (err) { ileti('Giriş olmadı: ' + err.message, 'hata'); }
  });
  $('cikis').addEventListener('click', () => { token = ''; sessionStorage.removeItem('kavanoz-yon'); goster(); });

  async function ayarYaz(d) { try { await B.ayarYaz(token, d); yukle(); } catch (err) { ileti('Olmadı: ' + err.message, 'hata'); } }
  $('bKement').addEventListener('click', () => ayarYaz('kement'));
  $('bOto').addEventListener('click', () => ayarYaz(''));
  function buyukYaz() {
    $('buyukNot').textContent = 'Şu an büyük kavanozda: ' + (secim === 'kement' ? 'Kement (elle seçildi)' : secim ? (adlar[secim] || 'seçili oyun') + ' (elle seçildi)' : 'otomatik: en yeni onaylı oyun, yoksa Kement');
  }

  function kart(r, bekleyen) {
    const el = document.createElement('article'); el.className = 'etiket yon';
    const resim = r.kapak_resmi && r.kapak_resmi.startsWith('data:image/jpeg;base64,') ? `<img class="mini" alt="" src="${r.kapak_resmi}">` : '';
    el.innerHTML = `<div>${resim}<h3>${kac(r.ad)}</h3><p class="alt">${kac(r.tur || 'Tür yok')} · yapan: <b>${kac(r.takma_ad)}</b> · ${r.boyut > 1e6 ? (r.boyut / 1e6).toFixed(1) + ' MB' : Math.round(r.boyut / 1000) + ' KB'} · ${new Date(r.created_at).toLocaleString('tr-TR')}</p>
      <p>${kac(r.aciklama)}</p><div class="yon-ac" hidden></div>
      <div class="eylem"><button class="dugme ikinci" data-e="dene" type="button">Dene</button>
      ${bekleyen ? '<button class="dugme" data-e="onayli" type="button">Onayla</button><button class="dugme ikinci" data-e="reddedildi" type="button">Reddet</button>' : '<button class="dugme ikinci" data-e="one" type="button">Öne çıkar</button><button class="dugme ikinci" data-e="reddedildi" type="button">Yayından kaldır</button>'}
      <label class="dugme ikinci dosya-dugme">${resim ? 'Kapağı değiştir' : 'Kapak ekle'}<input type="file" accept="image/png,image/jpeg,image/webp"></label></div></div>`;
    el.querySelector('input[type=file]').addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      try { ileti('Kapak hazırlanıyor…'); await B.kapakYaz(token, r.id, await B.kucult(f)); yukle(); }
      catch (err) { ileti('Kapak olmadı: ' + err.message, 'hata'); }
    });
    el.addEventListener('click', async e => {
      const d = e.target.closest('button'); if (!d) return;
      if (d.dataset.e === 'dene') {
        const k = el.querySelector('.yon-ac');
        if (!k.hidden) { k.hidden = true; k.textContent = ''; return; }
        d.disabled = true; d.textContent = 'Yükleniyor…';
        try {
          const f = document.createElement('iframe'); f.sandbox = 'allow-scripts allow-pointer-lock'; f.srcdoc = B.kutu(await B.htmlAl(token, r.id)); f.title = r.ad;
          k.hidden = false; k.append(f);
        } catch (err) { ileti('Oyun açılamadı: ' + err.message, 'hata'); }
        d.disabled = false; d.textContent = 'Dene'; return;
      }
      if (d.dataset.e === 'one') return ayarYaz(r.id);
      d.disabled = true;
      try { await B.karar(token, r.id, d.dataset.e); if (d.dataset.e !== 'onayli' && secim === r.id) await B.ayarYaz(token, ''); yukle(); } catch (err) { ileti('Olmadı: ' + err.message, 'hata'); d.disabled = false; }
    });
    return el;
  }
  async function yukle() {
    try {
      const [b, o, a] = await Promise.all([B.liste(token, 'bekliyor'), B.liste(token, 'onayli'), B.ayar()]);
      secim = a; adlar = Object.fromEntries(o.map(r => [r.id, r.ad]));
      const doldur = (id, l, bk, bos) => { const k = $(id); k.textContent = ''; if (!l.length) { k.innerHTML = `<p class="bos-not">${bos}</p>`; return; } l.forEach(r => k.append(kart(r, bk))); };
      doldur('bekleyen', b, true, 'Bekleyen oyun yok.'); doldur('yayinda', o, false, 'Henüz onaylı oyun yok.');
      $('sayi').textContent = b.length ? '(' + b.length + ')' : ''; buyukYaz(); ileti('');
    } catch (err) {
      if (err.durum === 401 || /JWT/i.test(err.message)) { token = ''; sessionStorage.removeItem('kavanoz-yon'); goster(); ileti('Oturum süresi doldu, yeniden gir.', 'hata'); }
      else ileti('Liste alınamadı: ' + err.message, 'hata');
    }
  }
  goster();
})();
