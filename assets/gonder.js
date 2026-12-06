(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const kutu = $('durum');
  function ileti(m, tur) { kutu.hidden = false; kutu.className = 'durum ' + tur; kutu.textContent = m; }
  if (!window.Bulut.hazir) { $('form').hidden = true; ileti('Oyun gönderme henüz açılmadı. Birazdan tekrar bak.', 'hata'); return; }
  $('form').addEventListener('submit', async e => {
    e.preventDefault();
    if ($('bal').value) return;                                 // bot tuzağı
    const dosya = $('dosya').files[0];
    if (!dosya) return ileti('Bir HTML dosyası seç.', 'hata');
    if (!/\.html?$/i.test(dosya.name)) return ileti('Dosya .html ile bitmeli.', 'hata');
    if (dosya.size > 2000000) return ileti('Dosya 2 MB sınırını aşıyor. Resim ve sesleri küçültmeyi dene.', 'hata');
    if (Date.now() - (+localStorage.getItem('kavanoz-son') || 0) < 60000) return ileti('Bir dakika içinde ikinci oyun gönderemezsin. Biraz bekle.', 'hata');
    const html = await dosya.text();
    if (html.length < 200 || !/<(script|canvas|body|html)/i.test(html)) return ileti('Bu dosya bir oyuna benzemiyor. Tek dosyalık bir HTML oyunu seç.', 'hata');
    $('gonder').disabled = true; ileti('Gönderiliyor…', 'bilgi');
    try {
      const kf = $('kapakDosya').files[0];
      let kapak = null;
      if (kf) { try { kapak = await window.Bulut.kucult(kf); } catch (err) { $('gonder').disabled = false; return ileti('Kapak resmi: ' + err.message, 'hata'); } }
      await window.Bulut.gonder({ad: $('ad').value.trim(), tur: $('tur').value.trim() || null, aciklama: $('aciklama').value.trim(), takma_ad: $('takma').value.trim(), html, kapak_resmi: kapak});
      localStorage.setItem('kavanoz-son', Date.now());
      $('form').reset(); ileti('Oyunun gönderildi. Kavanoz\'un sahibi deneyip onaylarsa rafta görünür.', 'tamam');
    } catch (err) { ileti('Gönderilemedi: ' + err.message, 'hata'); }
    $('gonder').disabled = false;
  });
})();
