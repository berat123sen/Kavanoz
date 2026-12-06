/* Supabase REST konuşmacısı (kütüphanesiz). Gönderilen oyunlar burada okunur ve yazılır. */
(() => {
  'use strict';
  const A = window.KAVANOZ_AYAR || {};
  const hazir = !!(A.url && A.anahtar);
  const T = '/rest/v1/oyun_gonderileri';
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const RENK = ['#c32f3c', '#2a529f', '#d29410', '#2f8f5b', '#7a3fa0', '#c2561d'];

  async function istek(yol, o = {}) {
    if (!hazir) throw new Error('Gönderim henüz açılmadı.');
    const baslik = {apikey: A.anahtar, 'Content-Type': 'application/json', ...(o.ek || {})};
    /* Yeni tip anahtarlar JWT değildir: Authorization yalnız oturum belirteciyle gider. */
    if (o.token) baslik.Authorization = 'Bearer ' + o.token;
    else if (!A.anahtar.startsWith('sb_')) baslik.Authorization = 'Bearer ' + A.anahtar;
    const r = await fetch(A.url.replace(/\/$/, '') + yol, {method: o.yontem || 'GET', headers: baslik, body: o.govde ? JSON.stringify(o.govde) : undefined});
    if (!r.ok) {
      let m = ''; try { const j = await r.json(); m = j.message || j.msg || j.error_description || ''; } catch (e) {}
      const e = new Error(m || 'İstek başarısız (' + r.status + ')'); e.durum = r.status; throw e;
    }
    return (r.headers.get('content-type') || '').includes('json') ? r.json() : null;
  }
  const sec = 'id,ad,tur,aciklama,takma_ad,created_at,kapak_resmi';
  const MOTIF = ['isik', 'kabarcik', 'yildiz'];
  const JPEG = 'data:image/jpeg;base64,';
  const kimlik = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

  /* Giren HTML'e küçük bir koruma eklenir: kapalı kutuda localStorage yoksa oyun çökmesin. */
  const KALKAN = '<script>try{localStorage.getItem("k")}catch(e){var m={};Object.defineProperty(window,"localStorage",{value:{getItem:function(k){return k in m?m[k]:null},setItem:function(k,v){m[k]=String(v)},removeItem:function(k){delete m[k]},clear:function(){m={}},key:function(i){return Object.keys(m)[i]||null},get length(){return Object.keys(m).length}}})}<\/script>';
  function kutu(html) {
    const m = html.match(/<head[^>]*>/i) || html.match(/<html[^>]*>/i);
    let i = 0;
    if (m) i = m.index + m[0].length; else { const d = html.match(/^\s*<!doctype[^>]*>/i); i = d ? d[0].length : 0; }
    return html.slice(0, i) + KALKAN + html.slice(i);
  }

  window.Bulut = {
    hazir, kutu,
    haritala: r => ({id: 'b-' + r.id, ad: r.ad, tur: r.tur || 'Topluluk oyunu', ozet: r.aciklama, yapan: r.takma_ad, cihaz: '', kapak: RENK[kimlik(r.id) % RENK.length], isik: '#ffe066', bulut: true, zaman: r.created_at, motif: MOTIF[kimlik(r.id + 'm') % MOTIF.length], resim: r.kapak_resmi && r.kapak_resmi.startsWith(JPEG) ? r.kapak_resmi : null}),
    onayli: () => istek(T + '?durum=eq.onayli&select=' + sec + '&order=created_at.desc&limit=40'),
    tek: async id => {
      if (!UUID.test(id)) return null;
      const l = await istek(T + '?id=eq.' + id + '&durum=eq.onayli&select=' + sec + ',html');
      return l[0] || null;
    },
    ayar: async () => { try { const l = await istek('/rest/v1/site_ayari?anahtar=eq.one_cikan&select=deger'); return l[0] ? l[0].deger : ''; } catch (e) { return ''; } },
    ayarYaz: (token, deger) => /^(|kement|[0-9a-f-]{36})$/i.test(deger) ? istek('/rest/v1/site_ayari?anahtar=eq.one_cikan', {yontem: 'PATCH', govde: {deger}, token, ek: {Prefer: 'return=minimal'}}) : Promise.reject(new Error('Geçersiz değer')),
    kapakYaz: (token, id, resim) => UUID.test(id) && resim.startsWith(JPEG) ? istek(T + '?id=eq.' + id, {yontem: 'PATCH', govde: {kapak_resmi: resim}, token, ek: {Prefer: 'return=minimal'}}) : Promise.reject(new Error('Geçersiz kapak')),
    /* Seçilen resmi küçültüp JPEG verisine çevirir (en çok ~58 KB). */
    kucult: file => new Promise((coz, red) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onerror = () => { URL.revokeObjectURL(url); red(new Error('Resim açılamadı')); };
      im.onload = () => {
        URL.revokeObjectURL(url);
        for (const [boy, kal] of [[360, .82], [360, .6], [300, .6], [240, .55], [200, .5]]) {
          const k = Math.min(1, boy / Math.max(im.width, im.height)), c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
          const x = c.getContext('2d'); x.fillStyle = '#071012'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
          const d = c.toDataURL('image/jpeg', kal);
          if (d.startsWith(JPEG) && d.length <= 78000) return coz(d);
        }
        red(new Error('Resim çok ayrıntılı, daha sade bir resim dene'));
      };
      im.src = url;
    }),
    gonder: o => istek(T, {yontem: 'POST', govde: o, ek: {Prefer: 'return=minimal'}}),
    giris: async (eposta, sifre) => (await istek('/auth/v1/token?grant_type=password', {yontem: 'POST', govde: {email: eposta, password: sifre}})).access_token,
    liste: (token, durum) => istek(T + '?durum=eq.' + durum + '&select=' + sec + ',durum,boyut&order=created_at.desc&limit=40', {token}),
    htmlAl: async (token, id) => UUID.test(id) ? (await istek(T + '?id=eq.' + id + '&select=html', {token}))[0].html : Promise.reject(new Error('Geçersiz kimlik')),
    karar: (token, id, durum) => UUID.test(id) ? istek(T + '?id=eq.' + id, {yontem: 'PATCH', govde: {durum}, token, ek: {Prefer: 'return=minimal'}}) : Promise.reject(new Error('Geçersiz kimlik'))
  };
})();
