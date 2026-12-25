/* Koza Ajans · site sohbet penceresi
   Kullanım: <script src=".../sohbet/widget.js" data-api="https://api.kozaajans.com" defer></script>
   - Ziyaretçi işine uygun ajanı seçer, ajanla işini konuşur.
   - Telefon ve e-posta sohbete değil, sondaki ayrı forma yazılır (yapay zekâya hiç gitmez).
   - Talep sunucuya kaydedilir; Patron inceleyip dönüş yapar. Bot fiyat vermez, söz vermez. */
(() => {
  if (window.__kozaSohbet) return; window.__kozaSohbet = true;
  const betik = document.currentScript, KOK = betik.src.replace(/[^/]*$/, ''), API = (betik.dataset.api || '').replace(/\/$/, '');
  const ANAHTAR = (betik.dataset.mod === 'whatsapp') ? 'kozaSohbetWA' : 'kozaSohbet', MAKS_MESAJ = 30, MAKS_UZUNLUK = 800, MAKS_EK = 3, MAKS_BOYUT = 5 * 1024 * 1024;
  const AYDINLATMA = betik.dataset.aydinlatma || KOK + 'aydinlatma.html';
  // WhatsApp modu (data-mod="whatsapp"): iletişim formu yok, hiçbir şey kaydedilmez; sonunda özet ziyaretçinin kendi WhatsApp'ından gönderilir
  // data-canli="yok": sohbet sunucusu yokken Defne iki kısa soruyla isteği toplar, özeti ziyaretçi WhatsApp'tan gönderir
  const CANLI = betik.dataset.canli !== 'yok';
  const WA = betik.dataset.mod === 'whatsapp', WA_NO = (betik.dataset.wa || '').replace(/\D/g, '');
  const WA_ILK = "Merhaba, ben Defne 🤖 Koza Ajans'ın dijital asistanıyım.\n\nAdınızı ya da telefonunuzu yazmanıza gerek yok, sadece işinizi konuşalım. Sonunda kısa bir özet çıkarırım, onu WhatsApp'tan tek dokunuşla bize gönderirsiniz. Ne iş yapıyorsunuz?";
  // Kişisel bilgi daha bu tarayıcıdan çıkmadan silinir (yapay zekâya hiç gitmez)
  const KISISEL = [[/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[e-posta silindi]'], [/\bTR\s?\d{2}(?:\s?\d{4}){5}\s?\d{2}\b/gi, '[IBAN silindi]'],
    [/(?<!\d)\d{11}(?!\d)/g, '[numara silindi]'], [/(?:\+?90[\s-]?)?\(?0?5\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/g, '[telefon silindi]'], [/(?:\+?\d[\s-]?){10,15}/g, '[numara silindi]']];
  const temizle = t => KISISEL.reduce((x, [d, y]) => x.replace(d, y), t);
  let ajanlar = {}, d = JSON.parse(sessionStorage.getItem(ANAHTAR) || 'null') || {ajan:null, mesajlar:[], form:false, bitti:false};
  const kaydet = () => sessionStorage.setItem(ANAHTAR, JSON.stringify(d));

  const kap = document.createElement('div'); kap.id = 'koza-sohbet'; document.body.appendChild(kap);
  const kok = kap.attachShadow({mode:'open'});
  kok.innerHTML = `<style>
  :host{all:initial}
  *{box-sizing:border-box;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  .balon{position:fixed;right:20px;bottom:calc(20px + var(--koza-alt, 0px));z-index:2147483000;display:flex;align-items:center;gap:10px;background:#FF6B35;color:#fff;border:0;border-radius:999px;padding:12px 18px 12px 12px;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(30,42,68,.28);transition:transform .15s}
  .balon:hover{transform:translateY(-2px)} .balon .ik{width:34px;height:34px;border-radius:50%;background:#1E2A44;display:grid;place-items:center;font-size:18px}
  .balon .nokta{position:absolute;top:6px;left:38px;width:10px;height:10px;border-radius:50%;background:#2ECC71;border:2px solid #FF6B35}
  .panel{position:fixed;right:20px;bottom:20px;z-index:2147483001;width:380px;height:600px;max-height:calc(100vh - 40px);background:#F7F1E8;border-radius:18px;box-shadow:0 18px 50px rgba(30,42,68,.35);display:none;flex-direction:column;overflow:hidden;color:#1E2A44}
  .panel.acik{display:flex} .ust{background:#1E2A44;color:#fff;padding:14px 14px 14px 16px;display:flex;align-items:center;gap:10px}
  .ust img{width:40px;height:40px;border-radius:50%;border:2px solid #FF6B35;object-fit:cover} .ust .yazi{flex:1;min-width:0}
  .ust b{display:block;font-size:15px} .ust small{font-size:12px;opacity:.75;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ust button{background:none;border:0;color:#fff;font-size:22px;cursor:pointer;opacity:.8;padding:4px 6px;line-height:1} .ust button:hover{opacity:1}
  .govde{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
  .secim h3{margin:4px 2px 2px;font-size:16px} .secim p{margin:0 2px 8px;font-size:13px;color:#5B6478}
  .ajan{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border:1.5px solid #EADFCF;border-radius:14px;padding:10px 12px;cursor:pointer;margin-bottom:8px;color:#1E2A44;transition:border-color .15s,transform .15s}
  .ajan:hover{border-color:#FF6B35;transform:translateX(2px)} .ajan img{width:46px;height:46px;border-radius:50%;object-fit:cover;flex:none}
  .ajan b{font-size:14px;display:block} .ajan span{font-size:12.5px;color:#5B6478}
  .m{max-width:84%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word}
  .m.ajan-m{background:#fff;align-self:flex-start;border-bottom-left-radius:4px;box-shadow:0 1px 2px rgba(30,42,68,.08)}
  .m.kul{background:#1E2A44;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
  .m.bilgi{align-self:center;background:#FFE7DC;color:#9A3C12;font-size:12.5px;text-align:center}
  .yaziyor{align-self:flex-start;background:#fff;border-radius:14px;padding:10px 14px;display:flex;gap:4px}
  .yaziyor{align-items:center;max-width:84%} .yaziyor span{margin-left:4px;font-size:13px;color:#5B6478} .yaziyor i{flex:none} .yaziyor i{width:7px;height:7px;border-radius:50%;background:#B9B2A6;animation:z 1s infinite} .yaziyor i:nth-child(2){animation-delay:.15s} .yaziyor i:nth-child(3){animation-delay:.3s}
  @keyframes z{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-4px);opacity:1}}
  .alt{border-top:1px solid #EADFCF;background:#fff;padding:10px;display:flex;flex-direction:column;gap:8px}
  .satir{display:flex;gap:8px} textarea{flex:1;resize:none;border:1.5px solid #EADFCF;border-radius:12px;padding:9px 11px;font-size:14px;height:42px;max-height:110px;outline:none;color:#1E2A44}
  textarea:focus,input:focus{border-color:#FF6B35}
  .gonder{background:#FF6B35;color:#fff;border:0;border-radius:12px;width:44px;font-size:18px;cursor:pointer} .gonder:disabled{opacity:.5;cursor:default}
  .birak{background:none;border:1.5px dashed #FF6B35;color:#C24E1E;border-radius:10px;padding:7px;font-size:13px;font-weight:600;cursor:pointer}
  form{background:#fff;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:9px;box-shadow:0 1px 3px rgba(30,42,68,.1)}
  form h4{margin:0;font-size:15px} form .not{font-size:12px;color:#5B6478;margin:-4px 0 2px}
  label.alan{font-size:12.5px;font-weight:600;display:flex;flex-direction:column;gap:4px}
  input[type=text],input[type=tel],input[type=email]{border:1.5px solid #EADFCF;border-radius:10px;padding:9px 10px;font-size:14px;outline:none;color:#1E2A44}
  .onay{font-size:12px;display:flex;gap:8px;align-items:flex-start;line-height:1.4} .onay input{margin-top:2px;accent-color:#FF6B35}
  .onay a{color:#C24E1E} .ekler{font-size:12px;color:#5B6478}
  .dosya{font-size:12.5px} .hata{color:#C0392B;font-size:12.5px;min-height:0}
  .kaydet{background:#1E2A44;color:#fff;border:0;border-radius:10px;padding:11px;font-size:14px;font-weight:700;cursor:pointer} .kaydet:disabled{opacity:.6}
  .yeni{background:none;border:0;color:#C24E1E;font-size:13px;font-weight:600;cursor:pointer;align-self:center}
  .karsila{position:fixed;right:20px;bottom:calc(86px + var(--koza-alt, 0px));z-index:2147483000;width:280px;background:#fff;color:#1E2A44;border-radius:16px;padding:12px 32px 12px 12px;display:none;gap:10px;align-items:center;box-shadow:0 10px 30px rgba(30,42,68,.25);cursor:pointer;font-size:13.5px;line-height:1.4;animation:gel .35s ease-out}
  .karsila.acik{display:flex} .karsila img{width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid #FF6B35;flex:none}
  .karsila b{display:block;font-size:13px;color:#C24E1E} .karsila .x{position:absolute;top:4px;right:8px;background:none;border:0;font-size:18px;color:#9A927F;cursor:pointer}
  .karsila:after{content:'';position:absolute;right:34px;bottom:-7px;width:14px;height:14px;background:#fff;transform:rotate(45deg)}
  @keyframes gel{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  .hizli{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 6px} .hizli button{border:1.5px solid #FF6B35;background:#fff;color:#C24E1E;border-radius:999px;padding:6px 11px;font:inherit;font-size:12.5px;cursor:pointer} .hizli button:hover{background:#FF6B35;color:#fff}
  .balon,.gonder{color:#1E2A44} .balon{min-height:56px} .balon:focus-visible,button:focus-visible{outline:3px solid #1E2A44;outline-offset:2px}
  :host(.kucuk) .balon{padding:11px} :host(.kucuk) .balon .yz{display:none}
  .ust button{min-width:44px;min-height:44px} .gonder{min-height:44px} .birak,.yeni,.kaydet{min-height:44px} .hizli{gap:8px} .hizli button{min-height:44px;padding:6px 15px;font-size:14px} .hizli button:hover{color:#1E2A44}
  .birak,.yeni,.hizli button,.karsila b,.onay a{color:#B04418}
  textarea,input[type=text],input[type=tel],input[type=email]{font-size:16px} textarea{height:46px} .m{font-size:15px} .onay{font-size:13px} .onay input{width:22px;height:22px;flex:none;margin:0} form .not,.ekler,.imza{font-size:12.5px} .imza{color:#6B6557}
  .karsila .x{top:0;right:0;width:44px;height:44px;color:#6B6557} .karsila{padding-right:44px}
  .imza{font-size:11px;color:#9A927F;text-align:center}
  @media (max-width:520px){.panel{right:0;bottom:0;width:100vw;height:100dvh;max-height:none;border-radius:0}.balon{right:12px;bottom:calc(14px + var(--koza-alt, 0px))} .karsila{right:12px;width:min(270px,calc(100vw - 24px))} .karsila .uzun{display:none}
    .alt{padding-bottom:calc(10px + env(safe-area-inset-bottom))} .ust{padding-top:calc(10px + env(safe-area-inset-top))}}
  @media (max-height:500px){.panel{right:0;bottom:0;height:100dvh;max-height:none;border-radius:0} .ust{padding-top:4px;padding-bottom:4px} .karsila{display:none!important}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
  </style>
  <button class="balon" aria-label="Sohbeti aç"><span class="ik">💬</span><span class="nokta"></span><span class="yz">Bize yazın</span></button>
  <div class="karsila" role="button" tabindex="0"><img alt=""><div><b>Defne · Ön büro</b>Merhaba, hoş geldiniz 👋 Ben Defne. Size nasıl yardımcı olabilirim?<span class="uzun"> Buradan yazın, sizi doğru ekip arkadaşıma bağlayayım.</span></div><button class="x" aria-label="Kapat">×</button></div>
  <section class="panel" role="dialog" aria-label="Koza Ajans sohbet">
    <div class="ust"><img alt=""><div class="yazi"><b>Koza Ajans</b><small>Size nasıl yardımcı olabiliriz?</small></div><button class="geri" title="Baştan başla" aria-label="Geri">‹</button><button class="kapat" aria-label="Kapat">×</button></div>
    <div class="govde"></div>
    <div class="alt"></div>
  </section>`;
  const $ = s => kok.querySelector(s), balon = $('.balon'), panel = $('.panel'), govde = $('.govde'), alt = $('.alt');
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
  const asagi = () => govde.scrollTop = govde.scrollHeight;

  const karsila = $('.karsila');
  if (WA) karsila.querySelector('div').innerHTML = '<b>Defne · Dijital asistan</b>Merhaba 👋 Ben Defne, Koza Ajans\'ın dijital asistanıyım. İşinizi bana anlatın, özetini WhatsApp\'tan tek dokunuşla gönderin. Kişisel bilgi istemem.';
  const ac = () => { karsila.classList.remove('acik'); sessionStorage.setItem(ANAHTAR + 'K', '1'); panel.classList.add('acik'); balon.style.display = 'none'; ciz(); };
  // Sayfadaki düğmeler sohbeti açabilsin. Ajan adı verilirse (örn. 'site-ustasi') yeni sohbet o ajanla başlar; başlamış bir konuşma silinmez.
  let istenen = null;
  const ajanaGec = () => { const a = ajanlar[istenen]; if (a && !d.form && !d.bitti && !d.mesajlar.some(m => m.rol === 'kullanici')){ d = {ajan:istenen, mesajlar:[{rol:'ajan', kim:istenen, metin:a.ilk}], form:false, bitti:false}; kaydet(); } if (a) istenen = null; };
  window.kozaSohbetAc = id => { if (typeof id === 'string' && !WA) istenen = id; ajanaGec(); ac(); };
  document.addEventListener('click', e => { const h = e.target.closest('[data-sohbet-ac]'); if (h){ e.preventDefault(); ac(); } });
  balon.onclick = ac;
  // Karşılama: sayfaya gelen ziyaretçiyi sekreter Defne selamlar (oturumda bir kez)
  karsila.querySelector('img').src = KOK + 'avatar/sekreter.jpg';
  karsila.onclick = e => { if (e.target.closest('.x')){ karsila.classList.remove('acik'); sessionStorage.setItem(ANAHTAR + 'K', '1'); return; } ac(); };
  if ('kucuk' in betik.dataset) kap.className = 'kucuk';
  if (betik.dataset.karsilama !== 'yok' && !sessionStorage.getItem(ANAHTAR + 'K')) setTimeout(() => { if (!panel.classList.contains('acik')) karsila.classList.add('acik'); }, Number(betik.dataset.karsilama || 3500));
  $('.kapat').onclick = () => { panel.classList.remove('acik'); balon.style.display = ''; balon.focus({preventScroll:true}); };
  kok.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('acik')) $('.kapat').click(); });
  $('.geri').onclick = () => { if (d.mesajlar.some(m => m.rol === 'kullanici') && !d.bitti && !confirm('Sohbet silinip baştan başlansın mı?')) return; sifirla(); };
  const sifirla = () => { d = {ajan:null, mesajlar:[], form:false, bitti:false}; kaydet(); ciz(); };
  // Sohbeti ilk sekreter Defne açar; ajanlar yüklenince başlar
  const basla = () => { if (!d.ajan && ajanlar.sekreter){ d = {ajan:'sekreter', mesajlar:[{rol:'ajan', kim:'sekreter', metin:WA ? WA_ILK : ajanlar.sekreter.ilk}], form:false, bitti:false}; kaydet(); } };

  // Yalnızca deneme: adres sonunda #test-ozet varsa örnek bir sohbetle doğrudan özet kartı açılır
  if (WA && location.hash === '#test-ozet'){ d = {ajan:'satis-asistani', form:true, bitti:false, mesajlar:[
    {rol:'ajan', kim:'sekreter', metin:WA_ILK}, {rol:'kullanici', metin:"Nilüfer Özlüce'de kuaförüm, sitem yok, sadece Instagram var."},
    {rol:'ajan', kim:'satis-asistani', metin:'Site ve Instagram için mi düşünüyorsunuz? Ne zaman başlamak istersiniz?'},
    {rol:'kullanici', metin:'Evet ikisi de. Randevuları telefonla alıyorum, online randevu olsa iyi olur. Bu ay başlamak istiyorum.'}]}; kaydet(); history.replaceState(null, '', location.pathname); }
  fetch(KOK + 'ajanlar.json').then(r => r.json()).then(j => { ajanlar = j; ajanaGec(); if (panel.classList.contains('acik')) ciz(); else if (WA && d.form && !d.bitti) ac(); });

  function ciz(){
    govde.innerHTML = ''; alt.innerHTML = '';
    const a = ajanlar[d.ajan];
    $('.ust img').src = KOK + 'avatar/' + (a ? d.ajan : 'satis-asistani') + '.jpg';
    $('.ust b').textContent = a ? a.ad : 'Koza Ajans';
    $('.ust small').textContent = a ? a.hizmet + ' · genelde birkaç saniyede yanıtlar' : 'Size nasıl yardımcı olabiliriz?';
    $('.geri').style.visibility = a ? 'visible' : 'hidden';
    if (!a){ basla(); if (!ajanlar[d.ajan]){ secimCiz(); return; } return ciz(); }
    d.mesajlar.forEach(m => govde.appendChild(el('div', 'm ' + (m.rol === 'kullanici' ? 'kul' : m.rol === 'bilgi' ? 'bilgi' : 'ajan-m'), m.metin)));
    if (d.ajan === 'sekreter' && !d.mesajlar.some(m => m.rol === 'kullanici') && !d.form) govde.appendChild(hizliSec());
    if (d.bitti){ govde.appendChild(el('div', 'm bilgi', WA ? '✅ WhatsApp açıldı. Mesajı gönderdiğinizde bize ulaşır, CEO\'muz Umay size oradan döner. Teşekkürler!\n\nWhatsApp açılmadıysa: telefonunuzdan bu sayfayı açıp tekrar deneyin ya da özeti kopyalayıp bize yazın.' : '✅ Talebiniz bize ulaştı. Ekibimiz inceleyip en kısa sürede size dönecek. Teşekkürler!'));
      const y = el('button', 'yeni', 'Yeni bir talep başlat'); y.onclick = sifirla; govde.appendChild(y); asagi(); return; }
    if (WA && !d.bitti){ const n = el('div', 'imza', (CANLI ? 'Yapay zekâ cevaplar, kişisel bilgi yazmayın. ' : 'Kişisel bilgi yazmayın. ')), b = el('a', '', 'Bilgilendirme'); b.href = AYDINLATMA; b.target = '_blank'; b.rel = 'noopener'; b.style.cssText = 'color:#B04418;font-size:inherit'; n.appendChild(b); alt.appendChild(n); }
    if (d.form) govde.appendChild(WA ? ozetYap() : formYap());
    else girisCiz();
    asagi();
  }

  // Cevap beklenirken: üç nokta ve kimin yazdığı. Cevap gecikirse yazı değişir, ziyaretçi sohbetin durduğunu sanmaz
  function yaziyorYap(){
    const k = el('div', 'yaziyor'), y = el('span', '', (ajanlar[d.ajan]?.ad || 'Asistan') + ' yazıyor…'); k.setAttribute('role', 'status');
    k.innerHTML = '<i></i><i></i><i></i>'; k.appendChild(y);
    [[8000, 'Cevabınızı hazırlıyorum, biraz sürebilir…'], [18000, 'Her zamankinden uzun sürdü, hâlâ hazırlıyorum…']].forEach(([ms, t]) => setTimeout(() => { if (k.isConnected){ y.textContent = t; asagi(); } }, ms));
    return k;
  }

  // Defne'nin ilk mesajının altında hızlı seçenekler (tıklayınca o cümleyi yazar)
  function hizliSec(){
    const k = el('div', 'hizli');
    Object.entries(ajanlar).filter(([id]) => id !== 'sekreter').forEach(([id, a]) => {
      const b = el('button', '', a.kisa); b.onclick = () => { const t = kok.querySelector('textarea'); if (t){ t.value = a.kisa; t.dispatchEvent(new KeyboardEvent('keydown', {key:'Enter'})); } }; k.appendChild(b); });
    return k;
  }

  function secimCiz(){
    const s = el('div', 'secim'); s.appendChild(el('h3', '', 'Merhaba! 👋')); s.appendChild(el('p', '', 'Ne yaptırmak istiyorsunuz? Seçin, işinize bakan ekip arkadaşımızla konuşun.'));
    Object.entries(ajanlar).filter(([id]) => id !== 'sekreter').forEach(([id, a]) => {
      const b = el('button', 'ajan'); const im = el('img'); im.src = KOK + 'avatar/' + id + '.jpg'; im.alt = '';
      const y = el('div'); y.appendChild(el('b', '', a.kisa)); y.appendChild(el('span', '', a.ad + ' · ' + a.hizmet)); b.append(im, y);
      b.onclick = () => { d = {ajan:id, mesajlar:[{rol:'ajan', metin:a.ilk}], form:false, bitti:false}; kaydet(); ciz(); kok.querySelector('textarea')?.focus(); };
      s.appendChild(b); });
    govde.appendChild(s); alt.appendChild(el('div', 'imza', 'Koza Ajans · Bursa'));
  }

  function girisCiz(){
    const satir = el('div', 'satir'), t = el('textarea'), g = el('button', 'gonder', '➤');
    t.placeholder = 'Mesajınızı yazın…'; t.maxLength = MAKS_UZUNLUK; t.rows = 1; g.setAttribute('aria-label', 'Gönder');
    t.oninput = () => { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 110) + 'px'; };
    t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); gonder(); } };
    g.onclick = gonder; satir.append(t, g); alt.appendChild(satir);
    if (d.mesajlar.filter(m => m.rol === 'kullanici').length >= 1){
      const b = el('button', 'birak', WA ? '✅ Özetimi hazırla, WhatsApp\'tan göndereyim' : '📋 Bilgilerimi bırakmak istiyorum'); b.onclick = () => { d.form = true; kaydet(); ciz(); }; alt.appendChild(b); }
    async function gonder(){
      const ham = t.value.trim(); if (!ham || g.disabled) return;
      const metin = WA ? temizle(ham) : ham;
      if (d.mesajlar.length >= MAKS_MESAJ){ d.form = true; kaydet(); ciz(); return; }
      d.mesajlar.push({rol:'kullanici', metin}); t.value = ''; g.disabled = true;
      govde.appendChild(el('div', 'm kul', metin));
      if (WA && metin !== ham){ const bm = '🔒 Kişisel bilginizi sildim, bana gerek yok 🙂 Hiçbir yere gönderilmedi.'; d.mesajlar.push({rol:'bilgi', metin:bm}); govde.appendChild(el('div', 'm bilgi', bm)); }
      kaydet(); const yz = yaziyorYap(); govde.appendChild(yz); asagi();
      let cevap;
      try {
        if (!CANLI){ await new Promise(f => setTimeout(f, 700)); cevap = d.mesajlar.filter(m => m.rol === 'kullanici').length < 2 ? 'Teşekkürler, not aldım 👍 İşletmeniz ne iş yapıyor, işi ne zamana istiyorsunuz? Eklemek istediğiniz başka bir şey varsa onu da yazın.' : 'Teşekkürler 🙏 Yazdıklarınızın özetini çıkardım, WhatsApp\'tan bize gönderebilirsiniz. [FORM]'; }
        else { const r = await fetch(API + '/api/sohbet', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ajan:d.ajan, mod:WA ? 'whatsapp' : undefined, mesajlar:d.mesajlar.filter(m => m.rol !== 'bilgi')})});
        const j = await r.json(); if (!r.ok) throw new Error(j.hata || r.status); cevap = j.cevap; }
      } catch (e){ cevap = WA ? 'Şu an bağlantıda bir sorun var 🙏 Yazdıklarınızın özetini çıkarayım, WhatsApp\'tan bize gönderebilirsiniz. [FORM]' : 'Şu an bağlantıda bir sorun var 🙏 İsterseniz bilgilerinizi bırakın, biz size dönelim. [FORM]'; }
      const formAc = /\[FORM\]/i.test(cevap), ak = cevap.match(/\[AKTAR:([a-z-]+)\]/i);
      cevap = cevap.replace(/\[FORM\]/ig, '').replace(/\[AKTAR:[^\]]*\]/ig, '').trim();
      d.mesajlar.push({rol:'ajan', kim:d.ajan, metin:cevap}); if (formAc) d.form = true;
      const hedef = ak && ak[1].toLowerCase();
      if (d.ajan === 'sekreter' && hedef && hedef !== 'sekreter' && ajanlar[hedef]){ kaydet(); ciz(); await aktar(hedef); return; }
      kaydet(); ciz();
    }
    // Sekreter aktarınca: yeni ajan konuşmayı okuyup kendisi devam eder
    async function aktar(hedef){
      d.ajan = hedef; d.mesajlar.push({rol:'bilgi', metin:'🔀 Defne sizi ' + ajanlar[hedef].ad + "'na bağladı"}); kaydet(); ciz();
      const yz = yaziyorYap(); govde.appendChild(yz); asagi();
      let cevap;
      try {
        const r = await fetch(API + '/api/sohbet', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ajan:hedef, mod:WA ? 'whatsapp' : undefined, mesajlar:d.mesajlar.filter(m => m.rol !== 'bilgi')})});
        const j = await r.json(); if (!r.ok) throw new Error(j.hata || r.status); cevap = j.cevap;
      } catch (e){ cevap = ajanlar[hedef].ilk; }
      const formAc = /\[FORM\]/i.test(cevap); cevap = cevap.replace(/\[FORM\]/ig, '').replace(/\[AKTAR:[^\]]*\]/ig, '').trim();
      d.mesajlar.push({rol:'ajan', kim:hedef, metin:cevap}); if (formAc) d.form = true; kaydet(); ciz();
    }
  }

  // WhatsApp modu: özet kartı. Özet ziyaretçiye gösterilir, sunucuda saklanmaz; mesajı ziyaretçi kendi WhatsApp'ından gönderir.
  function ozetYap(){
    const k = el('form'); k.innerHTML = '<h4>📝 Proje özetiniz</h4><p class="not">Defne hazırlıyor…</p>';
    const metinYap = o => {
      const sat = ['Merhaba Koza Ajans, sitenizdeki Defne ile konuştum. Proje özetim:'];
      if (o.sektor) sat.push('• İşletme türü: ' + o.sektor);
      if (o.hizmet) sat.push('• İstediğim: ' + o.hizmet);
      if (o.istek) sat.push('• Kısaca: ' + o.istek);
      (o.detaylar || []).slice(0, 5).forEach(x => sat.push('• ' + x));
      if (o.tarih) sat.push('• Ne zaman: ' + o.tarih);
      if (o.butce) sat.push('• Bütçe: ' + o.butce);
      return temizle(sat.join('\n'));
    };
    const yedek = () => 'Merhaba Koza Ajans, sitenizdeki Defne ile konuştum. Konuştuklarımız:\n' + d.mesajlar.filter(m => m.rol === 'kullanici').map(m => '• ' + m.metin).join('\n');
    (async () => {
      let yazi;
      try {
        if (!CANLI) throw 0;
        const r = await fetch(API + '/api/ozet', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ajan:d.ajan, mesajlar:d.mesajlar.filter(m => m.rol !== 'bilgi')})});
        const j = await r.json(); yazi = j.ozet ? metinYap(j.ozet) : yedek();
      } catch (e){ yazi = yedek(); }
      k.innerHTML = `<h4>📝 Proje özetiniz</h4><p class="not">İsterseniz düzeltin. Bu sohbet hiçbir yere kaydedilmedi; özeti WhatsApp'tan siz gönderince bize ulaşır.</p>`;
      const ta = el('textarea'); ta.value = yazi; ta.style.flex = 'none'; ta.style.height = '170px'; ta.style.maxHeight = 'none'; ta.maxLength = 1200;
      const wa = el('button', 'kaydet', '🟢 WhatsApp\'tan gönder'); wa.type = 'button'; wa.style.background = '#25D366';
      // Telefonda: WhatsApp uygulaması doğrudan açılır. Bilgisayarda: WhatsApp masaüstü uygulaması açılır (web değil).
      const mobil = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
      wa.onclick = () => {
        const yazi = encodeURIComponent(temizle(ta.value));
        if (mobil) location.href = 'https://wa.me/' + WA_NO + '?text=' + yazi;
        else location.href = 'whatsapp://send?phone=' + WA_NO + '&text=' + yazi;
        d.bitti = true; kaydet(); setTimeout(ciz, 1500);
      };
      const kop = el('button', 'birak', '📋 Özeti kopyala'); kop.type = 'button';
      kop.onclick = async () => { try { await navigator.clipboard.writeText(ta.value); kop.textContent = '✔ Kopyalandı'; } catch (e){ ta.select(); } };
      const geri = el('button', 'birak', '💬 Sohbete devam et'); geri.type = 'button'; geri.onclick = () => { d.form = false; kaydet(); ciz(); };
      k.append(ta, wa, kop, geri); asagi();
    })();
    return k;
  }

  function formYap(){
    const f = el('form'); f.noValidate = true;
    f.innerHTML = `<h4>📋 İletişim bilgileriniz</h4><p class="not">Bu bilgiler yalnızca size dönüş yapmak için kullanılır, yapay zekâya gönderilmez.</p>
      <label class="alan">Ad soyad *<input type="text" name="ad" autocomplete="name" maxlength="80" required></label>
      <label class="alan">Telefon *<input type="tel" name="telefon" autocomplete="tel" placeholder="05xx xxx xx xx" maxlength="20" required></label>
      <label class="alan">E-posta *<input type="email" name="eposta" autocomplete="email" maxlength="120" required></label>
      <label class="alan">İşletme adı<input type="text" name="isletme" autocomplete="organization" maxlength="120"></label>
      <label class="alan">Dosya ekle (logo, örnek, doküman · en çok ${MAKS_EK} dosya, toplam 5 MB)<input class="dosya" type="file" name="dosya" multiple accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.webp"></label>
      <div class="ekler"></div>
      <label class="onay"><input type="checkbox" name="kvkk" required><span><a href="${AYDINLATMA}" target="_blank" rel="noopener">Aydınlatma Metni</a>'ni okudum; bilgilerimin talebime dönüş yapılması için işlenmesini kabul ediyorum. *</span></label>
      <label class="onay"><input type="checkbox" name="ileti"><span>Kampanya ve duyurular için bana e-posta / SMS gönderilebilir. (İsteğe bağlı, istediğim zaman reddedebilirim.)</span></label>
      <div class="hata" role="alert"></div><button class="kaydet" type="submit">Talebimi gönder</button>`;
    const hata = f.querySelector('.hata'), dosya = f.querySelector('.dosya'), ekler = f.querySelector('.ekler');
    dosya.onchange = () => { const l = [...dosya.files]; ekler.textContent = l.map(x => x.name).join(', '); };
    const geri = el('button', 'birak', '💬 Sohbete devam et'); geri.type = 'button'; geri.onclick = () => { d.form = false; kaydet(); ciz(); }; f.appendChild(geri);
    f.onsubmit = async e => {
      e.preventDefault(); hata.textContent = '';
      const v = Object.fromEntries(new FormData(f)), tel = (v.telefon || '').replace(/[^\d+]/g, '');
      if ((v.ad || '').trim().length < 3) return hata.textContent = 'Lütfen adınızı ve soyadınızı yazın.';
      if (!/^(\+?90)?0?5\d{9}$|^\+?\d{10,15}$/.test(tel)) return hata.textContent = 'Lütfen geçerli bir telefon numarası yazın.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.eposta || '')) return hata.textContent = 'Lütfen geçerli bir e-posta adresi yazın.';
      if (!f.kvkk.checked) return hata.textContent = 'Devam etmek için Aydınlatma Metni onayı gerekli.';
      const dl = [...dosya.files]; if (dl.length > MAKS_EK) return hata.textContent = `En çok ${MAKS_EK} dosya ekleyebilirsiniz.`;
      if (dl.reduce((t, x) => t + x.size, 0) > MAKS_BOYUT) return hata.textContent = 'Dosyaların toplamı 5 MB\'ı geçmesin.';
      const btn = f.querySelector('.kaydet'); btn.disabled = true; btn.textContent = 'Gönderiliyor…';
      try {
        const ek = await Promise.all(dl.map(x => new Promise((ok, red) => { const r = new FileReader(); r.onload = () => ok({ad:x.name, tur:x.type, veri:String(r.result).split(',')[1]}); r.onerror = red; r.readAsDataURL(x); })));
        const r = await fetch(API + '/api/talep', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({
          ajan:d.ajan, mesajlar:d.mesajlar.filter(m => m.rol !== 'bilgi'), ekler:ek, sayfa:location.href,
          iletisim:{ad:v.ad.trim(), telefon:tel, eposta:v.eposta.trim(), isletme:(v.isletme || '').trim()},
          onay:{kvkk:true, ticari_ileti:!!f.ileti.checked, zaman:new Date().toISOString()}})});
        const j = await r.json(); if (!r.ok) throw new Error(j.hata || r.status);
        d.bitti = true; d.form = false; kaydet(); ciz();
      } catch (err){ btn.disabled = false; btn.textContent = 'Talebimi gönder'; hata.textContent = 'Gönderilemedi, lütfen biraz sonra tekrar deneyin.'; }
    };
    return f;
  }
})();
