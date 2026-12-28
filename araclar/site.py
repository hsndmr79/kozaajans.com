#!/usr/bin/env python3
"""kozaajans.com üreticisi: blog, kategori sayfaları, RSS, hizmet sayfaları, sitemap.xml, robots.txt, ana sayfa SEO alanları.
Kurulum: pip install markdown pillow      Çalıştırma: python3 araclar/site.py
Yazılar: blog/_yazilar/<adres>.md  ·  Kapaklar: blog/gorseller/<adres>.jpg (1200x630)
Bu depo herkese açıktır: onaylanmamış taslağı buraya koymayın."""
import datetime, html, json, pathlib, re, shutil, sys
from email.utils import format_datetime
import markdown
from PIL import Image
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from hizmetler import HIZMETLER

KOK = pathlib.Path(__file__).resolve().parent.parent
ALAN = 'https://kozaajans.com'
KATEGORILER = {
  'web-sitesi': 'Web sitesi', 'google-seo': 'Google ve SEO', 'sosyal-medya': 'Sosyal medya',
  'video-reklam': 'Video ve reklam', 'tasarim-marka': 'Tasarım ve marka', 'yapay-zeka': 'Yapay zekâ'}
AYLAR = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split()
BLOG_ACIKLAMA = "İşletmeler için web sitesi, Google İşletme Profili, Instagram ve kısa video rehberleri. Koza Ajans blogu."
SLUG = re.compile(r'[a-z0-9]+(-[a-z0-9]+)*$')
KURUM = {'@type': 'Organization', '@id': ALAN + '/#kurum', 'name': 'Koza Ajans', 'url': ALAN + '/',
         'logo': ALAN + '/marka/logo/logo-yatay.svg'}
e = lambda s: html.escape(str(s), quote=True)
gun = lambda t: f'{t.day} {AYLAR[t.month - 1]} {t.year}'
hatalar, uyarilar = [], []

def yaz(yol, metin):
    p = KOK / yol; p.parent.mkdir(parents=True, exist_ok=True); p.write_text(metin, encoding='utf-8')

def veri(*ogeler):
    j = json.dumps({'@context': 'https://schema.org', '@graph': list(ogeler)}, ensure_ascii=False).replace('<', '\\u003c')
    return f'<script type="application/ld+json">{j}</script>'

def yol_izi(*adimlar):
    """adimlar: (ad, yol). Görünen yol izi ve BreadcrumbList aynı listeden çıkar."""
    son = len(adimlar) - 1
    h = ' › '.join(f'<span aria-current="page">{e(a)}</span>' if i == son else f'<a href="{y}">{e(a)}</a>' for i, (a, y) in enumerate(adimlar))
    ld = {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': a, 'item': ALAN + y} for i, (a, y) in enumerate(adimlar)]}
    return f'<nav class="iz" aria-label="Yol izi">{h}</nav>', ld

SERIT = '<a class="ofis-serit" href="/ofis/"><i class="yesil" aria-hidden="true"></i><span>Canlı ofisimiz şu an açık<span class="uzun">, ekibimizi çalışırken görün</span></span><b>İçeri girin <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg></b></a>'  # ana sayfadaki şeritle aynı kalmalı
MENU = [('/', 'Ana Sayfa'), ('/#hizmetler', 'Hizmetler'), ('/#markalar', 'Markalarımız'), ('/#projeler', 'Projelerimiz'), ('/ofis/', '<i class="yesil" aria-hidden="true"></i>Canlı Ofis'),
        ('/sosyal-sorumluluk/', 'Sosyal Sorumluluk'), ('/blog/', 'Blog')]  # ana sayfadaki üst menüyle aynı kalmalı
def menu(yol):
    bag = ''.join(f'<a href="{y}"{" aria-current=" + chr(34) + ("page" if y == yol else "true") + chr(34) if (y != '/' and yol.startswith(y)) or (y == "/#hizmetler" and yol.startswith("/hizmetler/")) else ""}>{ad}</a>' for y, ad in MENU)
    return (SERIT + f'<header class="ust" id="ust"><div class="kap"><a class="marka" href="/" aria-label="Koza Ajans ana sayfa"><img src="/marka/logo/logo-yatay.svg" alt="Koza Ajans" width="143" height="34"></a>'
            f'<nav id="anaMenu" aria-label="Ana menü">{bag}</nav><div class="sag"><a class="dugme" href="/#iletisim" data-sohbet-ac>Ücretsiz demo<span class="uzun">&nbsp;iste</span></a>'
            '<button class="menu-dugme" id="menuDugme" type="button" aria-label="Menü" aria-expanded="false" aria-controls="anaMenu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path class="cizgi" d="M4 7h16M4 12h16M4 17h16"/><path class="carpi" d="M6 6l12 12M18 6 6 18"/></svg></button></div></div></header>')
MENU_JS = """(() => { const u = document.getElementById('ust'), m = document.getElementById('anaMenu'), d = document.getElementById('menuDugme');
const ayar = a => { m.classList.toggle('acik', a); d.setAttribute('aria-expanded', a); d.setAttribute('aria-label', a ? 'Menüyü kapat' : 'Menü'); };
d.onclick = () => ayar(!m.classList.contains('acik')); m.addEventListener('click', e => { if (e.target.closest('a')) ayar(false); });
document.addEventListener('click', e => { if (!u.contains(e.target)) ayar(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('acik')) { ayar(false); d.focus(); } });
addEventListener('scroll', () => u.classList.toggle('kaydi', scrollY > 8), {passive: true}); })();"""

def sayfa(yol, baslik, aciklama, govde, ld=(), gorsel='/varliklar/video/ofis-tur.jpg', olcu=(1120, 630), tur='website', ek='', sohbet=False, dizin=True, dosya=None):
    kok = f'<link rel="canonical" href="{ALAN}{yol}">' if dizin else '<meta name="robots" content="noindex, follow">'
    yaz(dosya or yol.lstrip('/') + 'index.html', f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(baslik)}</title>
<meta name="description" content="{e(aciklama)}">
{kok}
<meta name="theme-color" content="#1E2A44">
<meta property="og:type" content="{tur}"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Koza Ajans">
<meta property="og:title" content="{e(baslik)}"><meta property="og:description" content="{e(aciklama)}"><meta property="og:url" content="{ALAN}{yol}">
<meta property="og:image" content="{ALAN}{gorsel}"><meta property="og:image:width" content="{olcu[0]}"><meta property="og:image:height" content="{olcu[1]}">
<meta name="twitter:card" content="summary_large_image">
{ek}<link rel="icon" href="/marka/logo/simge.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="Koza Ajans Blog" href="/blog/rss.xml">
<link href="/varliklar/yazi/yazi.css" rel="stylesheet"><link href="/varliklar/sayfa.css?v=20261228c" rel="stylesheet">
{veri(*ld) if ld else ''}</head><body>
<a class="atla" href="#icerik">İçeriğe geç</a>
{menu(yol)}
<main id="icerik" class="kap liste">{govde}</main>
<footer><div class="telif"><a href="{ALAN}/" aria-label="Koza Ajans, kozaajans.com"><img src="/marka/logo/simge.svg" alt="" width="24" height="24"></a><span>© Copyright <span class="telif-yil">2026</span> <a href="{ALAN}/">Koza Ajans</a> Tüm Hakları Saklıdır.</span></div>
<div>Türkiye geneli hizmet · <a href="/hizmetler/">Hizmetler</a> · <a href="/sosyal-sorumluluk/">Sosyal Sorumluluk</a> · <a href="/blog/rss.xml">RSS</a> · <a href="/yasal/kvkk.html">KVKK</a> · <a href="/yasal/gizlilik.html">Gizlilik</a></div></footer>
<script>document.querySelectorAll('.telif-yil').forEach(y => {{ y.textContent = Math.max(2026, new Date().getFullYear()); }});
{MENU_JS}</script>
{'<script src="/sohbet/widget.js" data-mod="whatsapp" data-canli="yok" data-wa="905432027808" data-karsilama="yok" defer></script>' if sohbet else ''}
</body></html>
''')

# ---------- Blog ----------
def oku(p):
    m = re.match(r'---\n(.*?)\n---\n(.*)', p.read_text(encoding='utf-8').replace('\r\n', '\n'), re.S)
    if not m: hatalar.append(f'{p.name}: başında --- ile ayrılmış bilgi bölümü yok'); return None
    b, anahtar = {}, None
    for s in m[1].split('\n'):
        if re.match(r'\s*-\s+', s) and anahtar: b[anahtar] = (b[anahtar] or []) + [re.sub(r'^\s*-\s+', '', s).strip()]
        elif ':' in s: anahtar, d = s.split(':', 1); anahtar = anahtar.strip(); b[anahtar] = d.strip().strip('"')
    H = lambda x: hatalar.append(f'{p.name}: {x}')
    U = lambda x: uyarilar.append(f'{p.name}: {x}')
    for a in ('baslik', 'aciklama', 'url', 'kategori', 'tarih', 'gorsel_alt'):
        if not b.get(a): H(f'"{a}" eksik')
    if any(not b.get(a) for a in ('baslik', 'aciklama', 'url', 'kategori', 'tarih', 'gorsel_alt')): return None
    if not SLUG.match(b['url']): H('url yalnız küçük harf (Türkçe karaktersiz), rakam ve tire olmalı')
    if b['url'] in ('kategori', 'gorseller'): H('bu url ayrılmış, başka ad seçin')
    if p.stem != b['url']: H(f'dosya adı {b["url"]}.md olmalı')
    if b['kategori'] not in KATEGORILER: H('kategori şunlardan biri olmalı: ' + ', '.join(KATEGORILER))
    b['etiketler'] = [x.strip().strip('"') for x in b['etiketler'].strip('[]').split(',') if x.strip()] if isinstance(b.get('etiketler'), str) else b.get('etiketler') or []
    if len(b['etiketler']) > 3: H('en çok 3 etiket')
    try:
        b['t'] = datetime.date.fromisoformat(b['tarih']); b['g'] = datetime.date.fromisoformat(b.get('guncelleme') or b['tarih'])
    except ValueError: H('tarih YYYY-AA-GG biçiminde olmalı'); return None
    if b['t'] > datetime.date.today(): H('tarih ileride; yazıyı yayın günü ekleyin')
    if b['g'] < b['t']: H('guncelleme tarihi yayın tarihinden önce')
    if len(b['baslik']) > 65: U(f'başlık {len(b["baslik"])} karakter, hedef 60')
    if not 110 <= len(b['aciklama']) <= 160: U(f'açıklama {len(b["aciklama"])} karakter, hedef 140-155')
    k = KOK / 'blog/gorseller' / (b['url'] + '.jpg')
    if not k.exists(): H(f'kapak yok: blog/gorseller/{b["url"]}.jpg')
    else:
        if Image.open(k).size != (1200, 630): H('kapak 1200x630 olmalı')
        if k.stat().st_size > 300_000: U('kapak 300 KB üstünde, küçültün')
    if re.search(r'^#\s', m[2], re.M): H('metinde tek # başlık olmasın, H1 başlıktan üretilir; ## ile başlayın')
    for alt, yol in re.findall(r'!\[(.*?)\]\((\S+?)[\s)]', m[2]):
        if not alt.strip(): H(f'görselin alt metni yok: {yol}')
        if yol.startswith('/') and not (KOK / yol[1:]).exists(): H(f'görsel yok: {yol}')
    b['ic'] = set(re.findall(r'\]\((/[^)\s#]*)', m[2]))
    if len(b['ic']) < 2: U('en az 2 iç bağlantı önerilir')
    b['kelime'] = len(re.findall(r'\w+', m[2])); b['yol'] = f'/blog/{b["url"]}/'
    m2 = re.sub(r'^(\s*[-*] )\[ \] ', r'\1☐ ', m[2], flags=re.M)  # kontrol listesi kutusu
    g = markdown.markdown(m2, extensions=['tables', 'fenced_code', 'sane_lists', 'attr_list'])
    def boyut(x):
        d = KOK / x[1].lstrip('/')
        w, h = Image.open(d).size if x[1].startswith('/') and d.suffix != '.svg' and d.exists() else (0, 0)
        return x[0].replace('<img', '<img loading="lazy"' + (f' width="{w}" height="{h}"' if w else ''), 1)
    b['govde'] = re.sub(r'<img[^>]*?src="([^"]+)"[^>]*>', boyut, g)
    return b

def kart(y):
    return (f'<a class="kart" href="{y["yol"]}"><img src="/blog/gorseller/{y["url"]}.jpg" alt="" width="1200" height="630" loading="lazy">'
            f'<span class="ic"><span class="etiket">{e(KATEGORILER[y["kategori"]])}</span><h2>{e(y["baslik"])}</h2><p>{e(y["aciklama"])}</p><span class="tarih">{gun(y["t"])}</span></span></a>')

yazilar = [y for y in map(oku, sorted((KOK / 'blog/_yazilar').glob('*.md'))) if y]
yazilar.sort(key=lambda y: (y['t'], y['url']), reverse=True)
hizmet_yollari = {f'/hizmetler/{h["slug"]}/' for h in HIZMETLER}
dolu = [k for k in KATEGORILER if any(y['kategori'] == k for y in yazilar)]
gecerli = {y['yol'] for y in yazilar} | hizmet_yollari | {'/', '/blog/', '/hizmetler/', '/ofis/', '/sosyal-sorumluluk/'} | {f'/blog/kategori/{k}/' for k in dolu}
for y in yazilar:
    for b in y['ic']:
        if b not in gecerli and not (KOK / b[1:]).is_file(): hatalar.append(f'{y["url"]}.md: iç bağlantı açılmıyor: {b}')
for u in uyarilar: print('UYARI', u)
if hatalar:
    print('\n'.join('HATA ' + h for h in hatalar)); sys.exit('Hiçbir dosya değişmedi.')

for d in (KOK / 'blog').iterdir():  # silinen yazıların eski sayfaları kalmasın
    if d.is_dir() and d.name not in ('_yazilar', 'gorseller'): shutil.rmtree(d)
CAGRI = '<aside class="cagri"><p><b>Sıra sizin işletmenizde.</b> Ne yapmak istediğinizi birkaç cümleyle anlatın, web siteniz için önce ücretsiz demo hazırlayalım.</p><p><a class="dugme" href="/#iletisim">Bize yazın</a></p></aside>'
for y in yazilar:
    iz, izld = yol_izi(('Ana sayfa', '/'), ('Blog', '/blog/'), (KATEGORILER[y['kategori']], f'/blog/kategori/{y["kategori"]}/'), (y['baslik'], y['yol']))
    kapak = f'/blog/gorseller/{y["url"]}.jpg'
    ld = {'@type': 'BlogPosting', 'headline': y['baslik'], 'description': y['aciklama'], 'image': [ALAN + kapak], 'datePublished': str(y['t']),
          'dateModified': str(y['g']), 'inLanguage': 'tr', 'author': KURUM, 'publisher': KURUM, 'mainEntityOfPage': ALAN + y['yol'],
          'articleSection': KATEGORILER[y['kategori']], 'keywords': y['etiketler']}
    benzer = sorted((d for d in yazilar if d is not y), key=lambda d: (d['kategori'] != y['kategori'], -d['t'].toordinal()))[:3]
    hz = [h for h in HIZMETLER if h['kat'] == y['kategori']]
    g = (iz + f'<article><p class="etiket">{e(KATEGORILER[y["kategori"]])}</p><h1>{e(y["baslik"])}</h1><p class="tarih">Yazan: <a href="/">Koza Ajans ekibi</a> · Yayın: <time datetime="{y["t"]}">{gun(y["t"])}</time> · Güncelleme: <time datetime="{y["g"]}">{gun(y["g"])}</time> · {max(1, round(y["kelime"] / 200))} dk okuma</p>'
         + f'<img class="kapak" src="{kapak}" alt="{e(y["gorsel_alt"])}" width="1200" height="630" fetchpriority="high">{y["govde"]}'
         + (f'<p class="tarih">Etiketler: {e(", ".join(y["etiketler"]))}</p>' if y['etiketler'] else '')
         + ('<p>İlgili hizmetimiz: ' + ', '.join(f'<a href="/hizmetler/{h["slug"]}/">{e(h["ad"])}</a>' for h in hz) + '</p>' if hz else '') + CAGRI + '</article>'
         + (f'<h2>Bunları da okuyun</h2><div class="kartlar">{"".join(map(kart, benzer))}</div>' if benzer else ''))
    sayfa(y['yol'], f'{y["baslik"]} | Koza Ajans' if len(y['baslik']) <= 50 else y['baslik'], y['aciklama'], g, [ld, izld], kapak, (1200, 630), 'article',
          f'<meta property="article:published_time" content="{y["t"]}"><meta property="article:modified_time" content="{y["g"]}">\n')
secim = '<nav class="kategoriler" aria-label="Kategoriler">' + ''.join(f'<a href="/blog/kategori/{k}/">{e(KATEGORILER[k])}</a>' for k in dolu) + '</nav>' if dolu else ''
for k in dolu:
    iz, izld = yol_izi(('Ana sayfa', '/'), ('Blog', '/blog/'), (KATEGORILER[k], f'/blog/kategori/{k}/'))
    sayfa(f'/blog/kategori/{k}/', f'{KATEGORILER[k]} Yazıları | Koza Ajans Blog', f'Küçük işletmeler için {KATEGORILER[k]} konusunda sade ve uygulanabilir rehberler. Koza Ajans blogundaki bütün {KATEGORILER[k]} yazıları.',
          iz + f'<h1>{e(KATEGORILER[k])} yazıları</h1>{secim}<div class="kartlar">{"".join(kart(y) for y in yazilar if y["kategori"] == k)}</div>', [izld])
iz, izld = yol_izi(('Ana sayfa', '/'), ('Blog', '/blog/'))
BOS = '<p>İlk yazılarımız çok yakında burada. Esnafın internette görünmesi için adım adım rehberler hazırlıyoruz. O zamana kadar <a href="/hizmetler/">hizmetlerimize</a> bakabilirsiniz.</p>'
sayfa('/blog/', 'Esnaf için Dijital Rehberler | Koza Ajans Blog', BLOG_ACIKLAMA,
      iz + f'<h1>Esnaf için dijital rehberler</h1><p class="giris">Web sitesi, Google\'da görünmek, sosyal medya ve kısa video üzerine sade, uygulanabilir yazılar.</p>{secim}<div class="kartlar">{"".join(map(kart, yazilar)) or BOS}</div>', [izld], dizin=bool(yazilar))
zaman = lambda t: format_datetime(datetime.datetime(t.year, t.month, t.day, 6, tzinfo=datetime.timezone.utc))
yaz('blog/rss.xml', f'''<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Koza Ajans Blog</title><link>{ALAN}/blog/</link>
<description>Esnaf için web sitesi, Google ve sosyal medya rehberleri</description><language>tr</language>
<atom:link href="{ALAN}/blog/rss.xml" rel="self" type="application/rss+xml"/>
''' + ''.join(f'<item><title>{e(y["baslik"])}</title><link>{ALAN}{y["yol"]}</link><guid>{ALAN}{y["yol"]}</guid><pubDate>{zaman(y["t"])}</pubDate><category>{e(KATEGORILER[y["kategori"]])}</category><description>{e(y["aciklama"])}</description></item>\n' for y in yazilar[:30]) + '</channel></rss>\n')

# ---------- Hizmet sayfaları ----------
SLUGLA = {h['slug']: h for h in HIZMETLER}
def hkart(h): return (f'<a class="kart" href="/hizmetler/{h["slug"]}/"><img src="/varliklar/hizmetler/{h["video"]}.jpg" alt="" width="960" height="540" loading="lazy">'
                      f'<span class="ic"><h2>{e(h["ad"])}</h2><p>{e(h["kisa"])}</p></span></a>')
for h in HIZMETLER:
    yol, resim = f'/hizmetler/{h["slug"]}/', f'/varliklar/hizmetler/{h["video"]}.jpg'
    iz, izld = yol_izi(('Ana sayfa', '/'), ('Hizmetler', '/hizmetler/'), (h['ad'], yol))
    ld = {'@type': 'Service', 'name': h['ad'], 'serviceType': h['ad'], 'description': h['aciklama'], 'url': ALAN + yol, 'image': ALAN + resim,
          'areaServed': {'@type': 'Country', 'name': 'Türkiye'}, 'provider': KURUM}
    son = [y for y in yazilar if y['kategori'] == h['kat']][:3]
    g = (iz + f'<article class="hizmet"><h1>{e(h["h1"])}</h1><p class="giris">{e(h["giris"][0])}</p><p>{e(h["giris"][1])}</p>'
         f'<p><a class="dugme" href="/#iletisim" data-sohbet-ac>{"Ücretsiz demo iste" if h["slug"] == "web-sitesi" else "İşinizi anlatın"}</a></p>'
         + (f'<video class="kapak" controls playsinline preload="none" poster="{resim}" width="960" height="540" aria-label="{e(h["ad"])} hizmetini anlatan kısa film"><source src="/varliklar/hizmetler/{h["video"]}.mp4?v=20261225k" type="video/mp4"></video>'
            '<p class="tarih">Umay bir yapay zekâ karakteridir, sesi yapay zekâ ile üretilmiştir.</p>'
            if (KOK / f'varliklar/hizmetler/{h["video"]}.mp4').exists() else f'<img class="kapak" src="{resim}" alt="" width="960" height="540">')
         + ''.join(f'<h2>{e(a)}</h2><p>{e(b)}</p>' for a, b in h.get('onem', []))
         + '<h2>Neler yapıyoruz?</h2><ul class="kapsam">' + ''.join(f'<li><b>{e(a)}</b>{e(b)}</li>' for a, b in h['kapsam']) + '</ul>'
         '<h2>Nasıl çalışıyoruz?</h2><ol><li><b>Bize yazın.</b> İşinizi ve ne istediğinizi anlatın.</li><li><b>Önce görün.</b> '
         + ('Ücretsiz demo sitenizi hazırlarız.' if h['slug'] == 'web-sitesi' else 'Planı ve teklifi işe başlamadan önce siz görürsünüz.')
         + '</li><li><b>Onaylayın.</b> Onay verdiğiniz işi teslim ederiz. Her işi teslimden önce ekibimiz kontrol eder.</li></ol>'
         '<h2>Sizden ne isteriz?</h2><ul>' + ''.join(f'<li>{e(x)}</li>' for x in h['hazir']) + '</ul>'
         '<h2>Sık sorulan sorular</h2>' + ''.join(f'<h3>{e(s)}</h3><p>{e(c)}</p>' for s, c in h['sss']) + '</article>'
         + (f'<h2>Bu konudaki yazılarımız</h2><div class="kartlar">{"".join(map(kart, son))}</div>' if son else '')
         + f'<h2>Birlikte işe yarayan hizmetler</h2><div class="kartlar">{"".join(hkart(SLUGLA[s]) for s in h["ilgili"])}</div>')
    sayfa(yol, h['baslik'], h['aciklama'], g, [ld, izld], resim, (960, 540), sohbet=True)
iz, izld = yol_izi(('Ana sayfa', '/'), ('Hizmetler', '/hizmetler/'))
sayfa('/hizmetler/', 'Web Sitesi, SEO ve Sosyal Medya Hizmetleri | Koza Ajans', "Türkiye genelinde işletmelere, kurumlara ve esnafa web sitesi, SEO, sosyal medya, otomasyon, tanıtım filmi, kurumsal kimlik ve metin hizmetleri. Her birini ayrıntısıyla inceleyin.",
      iz + '<h1>Hizmetlerimiz</h1><p class="giris">Esnafa, işletmelere ve resmî kurumlara dijital hizmetler. Size uygun olanı seçin, ayrıntısını kendi sayfasında okuyun.</p><div class="kartlar">' + ''.join(map(hkart, HIZMETLER)) + '</div>' + CAGRI, [izld], sohbet=True)

# ---------- Sosyal sorumluluk ----------
AKADEMI = 'https://egitim.kozaajans.com/'
DIZILER = [  # (adres, kapak, ad, tanıtım, süre): egitim.kozaajans.com ile aynı kalmalı
  ('gorev-cuzdan', 'gencler', 'Görev: Cüzdan', 'Deniz on kilitli bir cüzdan bulur. Harçlık, enflasyon, kart borcu, ilk maaş ve dolandırıcılık. Her soruyu çözünce bir anahtar kazanır.', 3),
  ('kayip-para-dosyasi', 'yetiskinler', 'Kayıp Para Dosyası', 'Yıldız ailesinin evinden para kaybolur, Umay ipuçlarını izler. Ev bütçesi, acil durum parası, kredi ve borç, telefon dolandırıcılığı.', 3),
  ('gorev-cuzdan-2', 'gencler', 'Görev: Cüzdan 2, Borsa Şehri', 'Deniz, Efe ve Zeynep hisse almadan önce hangi soruların sorulacağını öğrenir.', 2),
  ('kayip-para-dosyasi-2', 'yetiskinler', 'Kayıp Para Dosyası 2, Tüyo Dosyası', 'Alt komşu Rıza Bey\'in parası eksilir. Aile, bir borsa tüyosunun izini başına kadar sürer.', 2)]
iz, izld = yol_izi(('Ana sayfa', '/'), ('Sosyal Sorumluluk', '/sosyal-sorumluluk/'))
ACIKLAMA = "Koza Ajans'ın sosyal sorumluluk projesi Umay Akademi: herkese açık, ücretsiz finansal okuryazarlık eğitimi. 40 kısa bölüm, üyelik ücretsiz, kart bilgisi yok."
sayfa('/sosyal-sorumluluk/', 'Sosyal Sorumluluk Projelerimiz | Koza Ajans', ACIKLAMA,
      iz + f'''<article><h1>Sosyal sorumluluk projelerimiz</h1>
<p class="giris">Eğitim videosu hazırlamak bizim işimiz. Bu işi yalnız müşterilerimiz için değil, herkes için de yapmak istedik. Bu yüzden hazırladığımız finansal okuryazarlık eğitimini ücretsiz olarak herkese açtık.</p>
<h2>Umay Akademi: ücretsiz finansal okuryazarlık eğitimi</h2>
<p>Umay Akademi'de para konuları kısa hikâyelerle anlatılır. Bütçe yapmayı, borcu yönetmeyi, birikime başlamayı ve dolandırıcılardan korunmayı günlük hayattan örneklerle öğrenirsiniz.</p>
<p><a class="dugme" href="{AKADEMI}">Ücretsiz eğitime başlayın</a></p>
<video class="kapak" controls playsinline preload="none" poster="/varliklar/akademi/tanitim.jpg" width="1280" height="720" aria-label="Umay Akademi tanıtım filmi"><source src="/varliklar/projeler/finansal-egitim.mp4" type="video/mp4"></video>
<p class="tarih">Umay bir yapay zekâ karakteridir. Sesler ve çizimler yapay zekâ ile üretilmiştir.</p>
<h2>Eğitimde neler var?</h2>
<ul class="kapsam"><li><b>4 dizi, 40 kısa bölüm</b>Her bölüm yaklaşık 2–3 dakika sürer. Yazılı metni de vardır.</li><li><b>Her bölümde küçük bir test</b>5 soruyu istediğiniz kadar tekrar çözersiniz.</li><li><b>Günlük hayattan görevler</b>Öğrendiğinizi evde ya da alışverişte denersiniz.</li><li><b>Katılım sertifikası</b>Bir dizinin 10 bölümünü bitirince ücretsiz indirirsiniz.</li></ul>
<h2>Gerçekten ücretsiz mi?</h2>
<p>Evet. Bütün bölümler ve sertifikalar ücretsizdir. Dersler ücretsiz üyelikle açılır. Google hesabınızla ya da e-postanızla girersiniz, kart bilgisi ya da ödeme istemeyiz. Test puanınız yalnız kendi cihazınızda durur, bize gönderilmez.</p>
<h2>Kimler izleyebilir?</h2>
<p>Bütün diziler her yaşa uygundur. Harçlığını yönetmek isteyen öğrenci de, ev bütçesi kuran aile de kendinden bir şey bulur.</p>
<p class="tarih">Bu eğitim genel bilgi verir, yatırım tavsiyesi değildir. Hiçbir ürün, yatırım ya da coin önerilmez.</p></article>
<h2>Bir dizi seçin</h2><div class="kartlar ikili">''' + ''.join(
      f'<a class="kart" href="{AKADEMI}finansal-okuryazarlik/{a}/"><img src="/varliklar/akademi/kapak-{k}.webp" alt="" width="800" height="450" loading="lazy"><span class="ic"><h3>{e(ad)}</h3><p>{e(t)}</p><span class="tarih">10 bölüm · her biri yaklaşık {dk} dk · ücretsiz</span></span></a>' for a, k, ad, t, dk in DIZILER) + '</div>',
      [{'@type': 'Course', 'name': 'Umay Akademi Finansal Okuryazarlık Eğitimi', 'description': ACIKLAMA, 'url': AKADEMI, 'inLanguage': 'tr', 'isAccessibleForFree': True, 'provider': KURUM}, izld],
      '/varliklar/akademi/tanitim.jpg', (1280, 720))

# ---------- Elle hazırlanan sayfaların SEO alanları (tekrar çalıştırmak zarar vermez) ----------
def ekle(ad, yol, aciklama=None, islem=None):
    p = KOK / ad; s = p.read_text(encoding='utf-8')
    s = re.sub(r'<!-- seo -->.*?<!-- /seo -->\n?', '', s, flags=re.S)
    ek = f'<link rel="canonical" href="{ALAN}{yol}">\n<meta property="og:url" content="{ALAN}{yol}">\n<meta property="og:locale" content="tr_TR">\n<meta property="og:site_name" content="Koza Ajans">\n'
    if aciklama: ek += f'<meta name="description" content="{e(aciklama)}">\n'
    if islem: s, fazla = islem(s); ek += fazla
    s, n = re.subn(r'(</title>\n)', lambda m: m[1] + f'<!-- seo -->\n{ek}<!-- /seo -->\n', s, count=1); assert n == 1, ad
    p.write_text(s, encoding='utf-8')

def ana(s):
    m = re.search(r'<script type="application/ld\+json">(.*?)</script>', s, re.S); d = json.loads(m[1])
    d.update({'@id': ALAN + '/#kurum', 'url': ALAN + '/', 'image': ALAN + '/varliklar/video/ofis-tur.jpg', 'email': 'bilgi@kozaajans.com', 'areaServed': {'@type': 'Country', 'name': 'Türkiye'}})
    d['hasOfferCatalog'] = {'@type': 'OfferCatalog', 'name': 'Hizmetler', 'itemListElement': [{'@type': 'Offer', 'itemOffered': {'@type': 'Service', 'name': h['ad'], 'url': f'{ALAN}/hizmetler/{h["slug"]}/'}} for h in HIZMETLER]}
    s = s.replace(m[0], '<script type="application/ld+json">\n' + json.dumps(d, ensure_ascii=False) + '\n</script>')
    for h in HIZMETLER:  # her karta kendi sayfasının bağlantısı
        i = s.index(f'id="{h["kart"]}"'); j = s.index('</article>', i); k = s[i:j]
        k = re.sub(r'<a class="git" href="/hizmetler/.*?</a>', '', k, flags=re.S); t = k.rindex('</div>')
        k = k[:t] + f'<a class="git" href="/hizmetler/{h["slug"]}/" aria-label="{e(h["ad"])}: ayrıntılar">Ayrıntılar</a>' + k[t:]
        s = s[:i] + k + s[j:]
    s = re.sub(r'(<nav aria-label="Yasal">)(?:<a href="/hizmetler/">Hizmetler</a>)?', r'\1<a href="/hizmetler/">Hizmetler</a>', s)
    site = json.dumps({'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'Koza Ajans', 'url': ALAN + '/', 'inLanguage': 'tr'}, ensure_ascii=False)
    return s, f'<meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">{site}</script>\n'

def ofis(s):
    H = '<h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0">Koza Ajans sanal ofisi</h1>'
    if '<h1' not in s: s = re.sub(r'(<body[^>]*>)', lambda m: m[1] + H, s, count=1)
    return s, f'<meta property="og:title" content="Koza Ajans Sanal Ofis">\n<meta property="og:image" content="{ALAN}/varliklar/video/ofis-tur.jpg">\n'

ekle('index.html', '/', islem=ana)
ekle('ofis/index.html', '/ofis/', islem=ofis)
ekle('yasal/kvkk.html', '/yasal/kvkk.html', "Koza Ajans'ın kozaajans.com üzerinden işlediği kişisel veriler, işleme amaçları ve KVKK kapsamındaki haklarınız hakkında aydınlatma metni.")
ekle('yasal/gizlilik.html', '/yasal/gizlilik.html', "kozaajans.com gizlilik politikası: sitede hangi bilgilerin işlendiği, nasıl korunduğu ve bizimle nasıl iletişime geçebileceğiniz.")
ekle('yasal/kullanim-sartlari.html', '/yasal/kullanim-sartlari.html', "kozaajans.com kullanım şartları: sitenin ve içeriklerinin kullanım kuralları, sorumluluklar ve iletişim bilgileri.")
ekle('sohbet/aydinlatma.html', '/sohbet/aydinlatma.html', "Koza Ajans sitesindeki sohbet için kişisel verilerin korunması aydınlatma metni.")

# ---------- Site haritası ve robots ----------
harita = [('/', None), ('/hizmetler/', None), ('/sosyal-sorumluluk/', None)] + [(f'/hizmetler/{h["slug"]}/', None) for h in HIZMETLER]
if yazilar: harita += [('/blog/', max(y['g'] for y in yazilar))]  # boş blog haritaya girmez
harita += [(f'/blog/kategori/{k}/', max(y['g'] for y in yazilar if y['kategori'] == k)) for k in dolu] + [(y['yol'], y['g']) for y in yazilar]
harita += [(f'/{p}', None) for p in ('ofis/', 'yasal/kvkk.html', 'yasal/gizlilik.html', 'yasal/kullanim-sartlari.html')]
sayfa('/404.html', 'Sayfa Bulunamadı | Koza Ajans', 'Aradığınız sayfa taşınmış ya da kaldırılmış olabilir.',
      '<h1>Bu sayfayı bulamadık</h1><p class="giris">Adres değişmiş ya da yanlış yazılmış olabilir.</p><p><a href="/">Ana sayfaya dönün</a> ya da <a href="/hizmetler/">hizmetlerimize</a> bakın.</p>',
      dizin=False, dosya='404.html')
yaz('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join(f'<url><loc>{ALAN}{y}</loc>{f"<lastmod>{t}</lastmod>" if t else ""}</url>\n' for y, t in harita) + '</urlset>\n')
yaz('robots.txt', f'User-agent: *\nAllow: /\n\nSitemap: {ALAN}/sitemap.xml\n')
print(f'Tamam: {len(yazilar)} yazı, {len(HIZMETLER)} hizmet sayfası, haritada {len(harita)} adres.')
