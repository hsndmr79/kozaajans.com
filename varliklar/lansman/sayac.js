// Açılış gecesi geri sayımı: davet sayfası ve ana sayfadaki bölüm birlikte kullanır.
// Tarih ofis/index.html içindeki LANSMAN_ZAMANI ile aynı olmalı.
(() => {
  const BAS = Date.parse('2026-12-28T22:00:00+03:00'), KAPI = 15*60e3, SURE = 2*3600e3;
  const kok = document.querySelectorAll('[data-lansman]'); let fark = 0, durum = '';
  const hepsi = (q, f) => kok.forEach(k => k.querySelectorAll(q).forEach(f));
  function guncelle(){
    const kalan = BAS - Date.now() - fark, yeni = kalan > KAPI ? 'once' : kalan > 0 ? 'kapi' : kalan > -SURE ? 'canli' : 'bitti';
    if (yeni !== durum){ durum = yeni; kok.forEach(k => { k.dataset.durum = yeni; if (k.id === 'acilis') k.hidden = yeni === 'bitti'; }); hepsi('[data-goster]', e => { e.hidden = !e.dataset.goster.split(' ').includes(yeni); }); }
    const s = Math.max(0, Math.ceil(kalan/1000)), d = {gun:Math.floor(s/86400), saat:Math.floor(s/3600) % 24, dakika:Math.floor(s/60) % 60, saniye:s % 60};
    hepsi('[data-sayi]', e => { const y = String(d[e.dataset.sayi]).padStart(2, '0'); if (e.textContent !== y) e.textContent = y; });
  }
  // Cihazın saati yanlış olabilir: sunucu saati esas alınır, en kısa süren deneme kullanılır
  async function saatEsitle(){
    let en = 1e9;
    for (let i = 0; i < 3; i++) try { const a = Date.now(), y = await fetch(location.pathname + '?saat-esitle=' + a, {method:'HEAD', cache:'no-store'}), b = Date.now(), s = Date.parse(y.headers.get('date')); if (s && b - a < en){ en = b - a; fark = s + 500 - (a + b)/2; } } catch {}
    guncelle();
  }
  guncelle(); setInterval(guncelle, 500); saatEsitle();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) saatEsitle(); });
})();
