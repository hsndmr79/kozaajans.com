// Koza Ajans canlı lansman gecesi: süsleme, sahne, kurdele, konfeti, havai fişek.
// Bu dosya yalnız lansmanda ya da provada yüklenir; ofisin normal açılışına yük bindirmez.
// Gösteri yalnız T'ye (başlangıçtan bu yana geçen saniye) bağlıdır: aynı T her cihazda aynı görüntüdür.
import {cizgiKarakter, uzan} from './cizgi.js';
import {yuzKur} from './yuz.js';
import {kalabalikKur, elDur, alkisla, sevin as sevinc} from './kalabalik.js';
import {PARTI, TESEKKUR, VEDA, ALKIS, alkisVar, partiKur, partiMuzik, danslaMi, halayMi, katla, vurus} from './parti.js';
// Umay'ın konuşması: [saniye, süre, ses dosyası, alt yazı, ekran başlığı]. Saatler kayıtların süresinden gelir; gösterinin geri kalanı bunların arkasına dizilir.
export const SAHNE = [
  [13.4, 4.0, 'k01', 'Bu gece gördüğünüz her şey… tam üç kez yarım kaldı.', '3 KEZ YARIM KALDI'],
  [18.1, 3.8, 'k02', 'İlkinde imkân yoktu. İkincisinde… kimse inanmadı.', 'İLK İKİ DENEME'],
  [22.5, 2.6, 'k03', 'Üçüncüsünde kurucumuz Hasan\'ın zamanı yetmedi.', 'ÜÇÜNCÜ DENEME'],
  [25.4, 2.1, 'k04', 'Hâlâ da yetmiyor, o ayrı konu!', 'ÜÇÜNCÜ DENEME'],
  [30.2, 1.6, 'k05', 'Ama o defter hiç kapanmadı.', 'DEFTER KAPANMADI'],
  [32.4, 2.6, 'k06', 'Dördüncüsünde… ben geldim!', 'BEN GELDİM!'],
  [38.6, 3.7, 'k07', 'İyi akşamlar! Ben Umay, Koza Ajans\'ın CEO\'suyum.', 'HOŞ GELDİNİZ'],
  [42.6, 2.6, 'k08', 'Ve evet, ben bir yapay zekâyım!', 'BEN BİR YAPAY ZEKÂYIM'],
  [46.9, 7.0, 'k09', 'Yarım kalmak nedir, biliyoruz. Bu yüzden bir sözümüz var: Kimseyi işiyle ve hayaliyle yalnız bırakmamak.', 'YALNIZ BIRAKMAYIZ'],
  [56.9, 3.7, 'k10', 'Esnafın, işletmelerin, kurumların işini internette görünür yapıyoruz.', 'İŞİNİZ İNTERNETTE'],
  [61.0, 3.5, 'k11', 'Web sitesi, sosyal medya, tanıtım filmi, mobil uygulama!', 'İŞİNİZ İNTERNETTE'],
  [65.0, 3.7, 'k12', 'Ajanlarımız gece gündüz hazırlıyor, son söz hep insanda.', 'SON SÖZ İNSANDA'],
  [69.1, 2.2, 'k13', 'Kendi hayallerimizi de yarım bırakmadık!', 'HAYALLERİMİZ'],
  [71.7, 3.7, 'k14', 'Umay Ablam, çocuğunuza dersini anlayana kadar anlatıyor.', 'UMAY ABLAM'],
  [75.8, 3.7, 'k15', 'Umay Akademi, parayı yönetmeyi ücretsiz öğretiyor.', 'UMAY AKADEMİ'],
  [79.9, 2.7, 'k16', 'Ludora\'da dostlarla okey masası kuruluyor. (18 yaş ve üzeri)', 'LUDORA'],
  [83.1, 5.3, 'k17', 'Umay Konuşuyor\'da hem öğreniyorum hem öğretiyorum, canlı yayında size sesli cevap veriyorum!', 'UMAY KONUŞUYOR'],
  [88.8, 7.8, 'k18', 'Umay Dijital Asistan ilacınızı hatırlatacak, Ucuzcu Bakkal\'da satıcılar size teklif verecek. İkisi de çok yakında!', 'ÇOK YAKINDA'],
  [99.6, 5.1, 'k19', 'Hayalimiz şu: Her esnafın anlatacak bir hikâyesi, her çocuğun inanacak bir yarını olsun.', 'HAYALİMİZ'],
  [105.5, 3.8, 'k20', 'Hasan Bey, siz "Şunu bir daha yapalım" dedikçe ben "Tamam" dedim.', 'HASAN BEY…'],
  [109.8, 2.4, 'k21', 'Yorulmadım, çünkü yapay zekâyım.', 'HASAN BEY…'],
  [113.7, 1.1, 'k22', 'Ama saydım!', 'AMA SAYDIM!'],
  [118.2, 5.8, 'k23', 'Şaka bir yana… o defteri kapatmadığınız için yürekten teşekkür ederim.', 'TEŞEKKÜR EDERİZ'],
  [129.2, 3.0, 'k24', 'Peki, sizin yarım kalan hikâyeniz ne?', 'SİZİN HİKÂYENİZ NE?'],
  [133.3, 1.9, 'k25', 'Bu gece o kapıyı birlikte açıyoruz.', 'BİRLİKTE AÇIYORUZ'],
  [135.6, 2.6, 'k26', 'Hazırsanız… ışıkları kapatıyoruz!', 'HAZIR MISINIZ?']];
// Adı geçen projenin adresi dev ekranda ve altta görünür: [ekrandaki yazı, alttaki yazı]
const ADRES = {k10:['kozaajans.com', '🌐 kozaajans.com'], k11:['kozaajans.com', '🌐 kozaajans.com'], k14:['umayablam.com', '📚 umayablam.com'], k15:['egitim.kozaajans.com', '🎓 egitim.kozaajans.com'], k16:['kozaajans.com', '🎲 Ludora: kozaajans.com'], k17:['kozaajans.com', '🎙️ Umay Konuşuyor: kozaajans.com'], k18:['Çok yakında kozaajans.com', '⏳ Çok yakında: kozaajans.com'], k24:['TikTok yorumlarına yazın', '💬 Hikâyenizi TikTok yorumlarına yazın'], k25:['TikTok yorumlarına yazın', '💬 Hikâyenizi TikTok yorumlarına yazın']};
const KARARMA = 139;
export const SURE = {giris:900, konusma:13, kararma:KARARMA, sayim:KARARMA + 6, kurdele:KARARMA + 16, fisek:KARARMA + 30, kapanis:KARARMA + 90, son:PARTI.bas, kutlama:7200};
const SZ = Object.fromEntries(SAHNE.map(q => [q[2], {bas:q[0], son:q[0] + q[1]}]));
// Havai fişek programı 150-306 arasında yazılıdır; bir dakikalık gösteriye açılış, karşılıklı renkler, halkalar, 7/24 ve final girer
const LOGO_T = 228.2;   // program saatiyle; gösteride FZ(LOGO_T)
const FZ = t => t < 190 ? SURE.kurdele + t - 150 : t < 214 ? SURE.fisek + t - 190 : t < 226 ? null : t < 236 ? SURE.fisek + 24 + t - 226 : t < 277 ? null : t < 284 ? SURE.fisek + 34 + t - 277 : SURE.fisek + 40 + t - 285;
const GELDIM = SZ.k06.son - .8;   // "ben geldim!": ışıklar bu anda açılır
// Salonun tepkisi: her alkış cümlenin son hecesinde başlar; [başlangıç, süre, güç, kayıt]
ALKIS.push([4, 6.5, .7, 'cosku'], [SZ.k04.son - .25, 4.5, 1.15, 'gulme1'], [SZ.k06.son - .3, 6.5, .95, 'cosku'], [SZ.k09.son - .3, 5.5, .8, 'alkis'], [SZ.k18.son - .3, 5.5, .9, 'cosku'], [SZ.k22.son - .15, 5.5, 1.2, 'gulme2'], [SZ.k08.son - .2, 3.1, 1, 'gulme3'], [SZ.k21.son - .2, 3.1, .9, 'gulme3'], [SZ.k23.son - .3, 8, 1, 'cosku'], [SZ.k26.son - .3, 5, .8, 'alkis'],
  [SURE.kurdele + .3, 15.8, 1, 'cosku'], [SURE.fisek + 14, 15.8, .6, 'cosku'], [SURE.kapanis - 7, 15.5, 1, 'cosku']); ALKIS.sort((a, b) => a[0] - b[0]);

const RENK = {lacivert:0x1E2A44, turuncu:0xFF6B35, krem:0xF7F1E8, altin:0xE8B04A, sampanya:0xE9CFA0};
const ara = (x, a, b) => x <= a ? 0 : x >= b ? 1 : (x - a)/(b - a), yum = x => x*x*(3 - 2*x), kar = (a, b, u) => a + (b - a)*u;
function tohum(s){ return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; }; }

// ---------- Havai fişek programı: [patlama anı, tür, x, y, renk 1, renk 2, boy, telefonda da var mı] ----------
// Türler: 0 küre, 1 uzun izli krizantem, 2 söğüt, 3 halka, 4 palmiye, 5 çıtırtı, 6 kelebek (marka), 7 "7/24" yazısı
export const PROGRAM = (() => {
  const l = [], r = tohum(2027), T = 0xFF7A3A, A = 0xFFC45A, B = 0x6FA8FF, K = 0xFFF1DC, P = 0xFF5C8A, Y = 0x63E6B0, ek = (t, ...a) => { const z = FZ(t); if (z !== null) l.push([z, ...a]); };
  // kurdele kesilir kesilmez: kapının üstünde ilk salvo
  [[-11, 25, .5, T, A], [11, 25, .5, T, A], [0, 32, 1.5, K, T], [-17, 28, 3, B, K], [17, 28, 3.6, P, K], [-6, 30, 5, A, K], [7, 28, 5.7, T, K], [0, 33, 7.2, 0xFFC45A, 0xFF9A3A], [-14, 27, 9, Y, K], [14, 27, 9.7, T, A], [0, 31, 11.4, K, A]].forEach(([x, y, d, a, b], i) => ek(150 + d, [1, 1, 0, 0, 1, 5, 0, 2, 1, 0, 1][i], x, y, a, b, 1.05, i < 8 || i === 10 ? 1 : 0));
  // havai fişek bölümünün açılışı: ortadan dışa beşli yelpaze
  [[0, 34, 0], [-12, 30, .45], [12, 30, .45], [-23, 25, .9], [23, 25, .9]].forEach(([x, y, d], i) => ek(192 + d, 1, x, y, i ? A : T, K, 1.1 - i*.03, 1));
  [[-8, 31], [9, 29], [0, 37]].forEach(([x, y], i) => ek(196.6 + i*.7, 0, x, y, [T, B, K][i], [A, K, T][i], 1, 1));
  // karşılıklı renkler: sol ve sağ sırayla konuşur
  [[T, A], [B, K], [P, K], [Y, K], [T, K], [B, A]].forEach(([a, b], i) => { const s = i % 2 ? 1 : -1, t = 202 + i*3.6; ek(t, [0, 5, 1][i % 3], s*(9 + r()*9), 26 + r()*6, a, b, .95, 1); ek(t + .9, [1, 0][i % 2], -s*(5 + r()*10), 24 + r()*6, b, a, .85, 1); ek(t + 1.9, 0, s*(1 + r()*5), 31 + r()*4, K, a, .7, 0); });
  // halkalar ve marka kelebeği
  ek(226, 3, -13, 30, A, K, 1, 1); ek(226.5, 3, 13, 30, T, K, 1, 1);
  // logo sahnesi: üç mermi patlar, kıvılcımları simgeyi ve "koza ajans" yazısını çizer (logoCiz)
  ek(LOGO_T, 0, 0, 41, T, K, .55, 1); ek(LOGO_T + .1, 0, -11, 27, K, A, .4, 1); ek(LOGO_T + .2, 0, 11, 27, T, A, .4, 1);
  // sakin bölüm: altın söğütler
  [[-10, 35, 239], [11, 33, 243], [0, 38, 247.4], [-17, 32, 252], [17, 32, 252.6]].forEach(([x, y, t], i) => ek(t, 2, x, y, 0xFFB84D, 0xFF8A2A, 1.2, i < 4 ? 1 : 0)); [[13, 27, 241], [-12, 28, 245.4], [-6, 26, 250]].forEach(([x, y, t]) => ek(t, 0, x, y, K, 0xFFB84D, .6, 1));
  // ritim geri gelir: palmiye ve çıtırtı
  [[-14, 27, 4, A], [14, 27, 4, T], [-4, 33, 5, K], [6, 30, 5, Y], [-18, 30, 5, P], [18, 30, 4, A], [0, 34, 1, B]].forEach(([x, y, tur, c], i) => { ek(258.5 + i*2.1, tur, x, y, c, K, 1, 1); ek(259.4 + i*2.1, i % 2 ? 0 : 1, -x*.7 + 5, y - 4 + r()*6, K, c, .75, i % 2 ? 0 : 1); });
  ek(277, 7, 0, 29, 0xFFC25A, 0xFFD9A0, 1.4, 1); ek(281.6, 1, -20, 27, T, A, .8, 1); ek(282.2, 1, 20, 27, T, A, .8, 1);
  // final: giderek sıklaşır, saniyede en çok iki parlama
  for (let i = 0, t = 285; t < 301.5; i++){ const c = [T, A, B, K, P, Y][i % 6], x = Math.sin(i*2.4)*(8 + r()*13); ek(t, [0, 1, 5, 0, 4][i % 5], x, 25 + r()*12, c, [K, A][i % 2], .9 + r()*.3, i % 2 ? 0 : 1); t += Math.max(.55, 1.15 - i*.035); }
  [[0, 40, 303], [-11, 36, 303.5], [11, 36, 303.5], [-22, 31, 304], [22, 31, 304]].forEach(([x, y, t], i) => ek(t, 2, x, y, 0xFFC45A, 0xFF9A3A, 1.45, i < 3 ? 1 : 0));
  return l.sort((a, b) => a[0] - b[0]);
})();
// Umay'ın kendi sesiyle hazır kayıtlar: [saniye, dosya]
const SOZ = [...SAHNE.map(q => [q[0], q[2]]), [SURE.kurdele + 1.6, 'a1'], [TESEKKUR[0][0] + .3, 'p1'], [TESEKKUR[1][0] + .3, 'p2'], [TESEKKUR[2][0] + .3, 'p4'], [TESEKKUR[3][0], 'p5'], [PARTI.halay + .6, 'h1'], ...VEDA.map((q, i) => [q[0], 't' + (i + 1)])];
// Umay'ın yüz ifadesi: gülümseme, kaş, iç kaş, göz altı (0-1); sözü olmayan anlarda gülümser
const DUYGU = {}; [['k01 k02 k03', -.15, .1, .7, 0], ['k05', .3, .5, .2, .1], ['k04 k08 k22', 1, .7, 0, .7], ['k06 k07 k11 k13 k26 a1 h1 p5 t1 t2 t3', .9, .8, 0, .5], ['k09 k19 k23', .3, .15, .55, .25], ['k20 k21', .7, .4, 0, .5], ['k24', .3, .6, .4, 0]].forEach(([l, ...q]) => l.split(' ').forEach(k => { DUYGU[k] = q; }));
const KONFETI = [SURE.kurdele, PARTI.kes + 3.4, PARTI.halay + 7, PARTI.halay + 62, PARTI.eglence - 1, PARTI.sakin + 442];   // kurdele, final, pasta, halay, toplu fotoğraf
const YUKSELIS = 1.3, OMUR = [2.4, 3, 4.6, 2.3, 3, 2.9, 3.8, 4.4];

// ---------- Kamera: [başlangıç, bitiş, konum 1, konum 2, bakış 1, bakış 2] ----------
export const CEKIM = [
  [0, 5, [0, 12, 48], [0, 7, 38], [0, 5, 0], [0, 3.8, 10]],
  [5, 9, [3.4, 3.5, 13.4], [1, 3.5, 13.4], [0, .2, 21.4], [0, .2, 21.4]],
  [9, SZ.k01.bas, [8.4, 2.8, 26], [6.2, 2.6, 24.6], [0, 2.8, 14], [.4, 2.4, 14]],
  [SZ.k01.bas, SZ.k03.bas, [.2, 1.75, 23.6], [.9, 1.5, 21], [1.2, 1.7, 15], [1.4, 1.4, 15]],
  [SZ.k03.bas, SZ.k05.bas, [-1.1, 1.5, 20.8], [-.5, 1.45, 20.2], [.9, 1.15, 14.9], [1, 1.1, 14.9]],
  [SZ.k05.bas, SZ.k06.son, [.55, 1.3, 18.9], [.85, 1.28, 18.3], [1.6, 1.12, 15.1], [1.64, 1.1, 15.1]],
  [SZ.k06.son, SZ.k07.bas, [0, 2.2, 22], [0, 2.6, 28], [0, 3, 14], [0, 3.2, 14]],
  [SZ.k07.bas, SZ.k09.bas, [.7, 1.4, 20], [.95, 1.3, 18.9], [1.5, 1.2, 15], [1.6, 1.12, 15]],
  [SZ.k09.bas, SZ.k09.son, [-.4, 1.5, 19.6], [.2, 1.45, 19], [1.4, 1.15, 15.1], [1.5, 1.12, 15.1]],
  [SZ.k09.son, SZ.k10.bas, [-3, 3.3, 13.4], [-2, 3.1, 13.4], [.8, .2, 21], [.6, .2, 21]],
  [SZ.k10.bas, SZ.k13.bas, [8, 3, 26.4], [6, 2.8, 25.4], [0, 2.8, 13.8], [.4, 2.5, 14]],
  [SZ.k13.bas, SZ.k15.bas, [0, 1.8, 23.6], [.6, 1.6, 22], [1, 2, 15], [1.2, 1.8, 15]],
  [SZ.k15.bas, SZ.k17.bas, [-6.4, 2.8, 25.4], [-4.8, 2.7, 24.8], [.2, 2.9, 14], [.3, 2.7, 14]],
  [SZ.k17.bas, SZ.k18.bas, [.4, 1.35, 19.4], [.75, 1.3, 18.7], [1.55, 1.14, 15.1], [1.6, 1.12, 15.1]],
  [SZ.k18.bas, SZ.k18.son, [3.4, 2.4, 25], [2.2, 2.6, 26.4], [.4, 2.7, 14], [.3, 2.8, 14]],
  [SZ.k18.son, SZ.k19.bas, [3, 3.3, 13.4], [2, 3.1, 13.4], [-.8, .2, 21], [-.6, .2, 21]],
  [SZ.k19.bas, SZ.k20.bas, [.2, 1.45, 20], [.75, 1.3, 18.5], [1.5, 1.15, 15.1], [1.6, 1.1, 15.1]],
  [SZ.k20.bas, SZ.k23.bas, [-.8, 1.45, 20.2], [-.3, 1.4, 19.7], [1.05, 1.1, 14.9], [1.1, 1.1, 14.9]],
  [SZ.k23.bas, SZ.k23.son + 1.4, [-.4, 1.4, 19.6], [-.2, 1.35, 19], [1, 1.1, 14.9], [.95, 1.1, 14.9]],
  [SZ.k23.son + 1.4, SZ.k24.bas, [-4, 3.6, 13.6], [4, 3.6, 13.6], [0, .2, 21.4], [0, .2, 21.4]],
  [SZ.k24.bas, SZ.k25.bas, [.9, 1.35, 19.2], [1.3, 1.24, 17.6], [1.62, 1.12, 15.1], [1.66, 1.1, 15.1]],
  [SZ.k25.bas, KARARMA, [-7, 3, 27], [-4, 2.8, 26], [0, 2.8, 14], [0, 3, 14]],
  [KARARMA, SURE.kurdele - 6, [0, 3.4, 36], [0, 3, 31], [0, 4.6, 10], [0, 4.4, 10]],
  [SURE.kurdele - 6, SURE.kurdele - 2.6, [-3, 3.4, 13.6], [-2, 3.3, 13.6], [.6, .4, 21], [.4, .4, 21]],
  [SURE.kurdele - 2.6, SURE.kurdele + 3, [.1, 1.5, 21.4], [.1, 1.6, 23], [.1, 1.3, 15.4], [.05, 1.8, 14.9]],
  [SURE.kurdele + 3, SURE.kurdele + 9, [0, 2.2, 32], [0, 2.4, 38], [0, 8.2, 4], [0, 9.2, 2], 52],
  [SURE.kurdele + 9, SURE.fisek, [-4, 3.8, 13.4], [3, 3.8, 13.4], [0, .2, 21.4], [0, .2, 21.4]],
  [SURE.fisek, SURE.fisek + 24, [0, 2.4, 40], [-6, 3, 42], [0, 11.6, -6], [0, 12, -8], 54],
  [SURE.fisek + 24, SURE.fisek + 34, [0, 2.8, 43], [0, 3, 46], [0, 15.4, -10], [0, 16, -10], 56],
  [SURE.fisek + 34, SURE.fisek + 41, [0, 3, 54], [0, 3.2, 55], [0, 12.6, -10], [0, 12.6, -10], 58],
  [SURE.fisek + 41, PARTI.bas + .1, [0, 2.6, 42], [0, 4.4, 48], [0, 12.6, -8], [0, 12.2, -9], 54]];
const BEKLEME = [   // başlamadan önce ve kutlamada dönen sakin çekimler
  [22, [-9, 3.4, 33], [9, 3.4, 33], [0, 5, 10], [0, 5, 10]], [16, [-2.2, 1.8, 14.7], [2, 1.7, 14.7], [0, .5, 19], [0, .5, 19]],
  [18, [7.4, 2, 22.5], [4.6, 3, 24], [0, 3.4, 14], [0, 3.6, 14]], [18, [0, .8, 27], [0, 1.6, 22.5], [0, 2.4, 14], [0, 3.6, 14]], [20, [15, 9, 36], [2, 12, 42], [0, 4.4, 6], [0, 4.6, 4]]];

export async function kur(c){
  c.sahne.userData.lansman = true;   // ofis bu sırada karakter değiştirmez
  // çizimden yapılmış karakterler: kurucu yalnız bu gecede; gelmezse gösteri onsuz sürer
  const cizgi = Object.fromEntries(await Promise.all(['kurucu', 'umay'].map(async ad => [ad, ad === 'umay' && c.kisiler.umay.v.yakinGetir ? (await c.kisiler.umay.v.yakinGetir(), null) : await cizgiKarakter(c.THREE, ad, {MOBIL:c.MOBIL}).catch(() => null)])));
  const kurucu = cizgi.kurucu && {a:{id:'kurucu', ad:'Kurucu'}, v:cizgi.kurucu, yol:[], faz:2.1, poz:'ayakta', hedefPoz:'ayakta', hedefYon:0, durum:'bosta', yer:'lansman', w:0, adim:0, hizi:0};
  const kisiler = kurucu ? {...c.kisiler, kurucu} : c.kisiler; if (kurucu) c.sahne.add(kurucu.v.kok);
  const umayEski = kisiler.umay.v; if (cizgi.umay){ const u = cizgi.umay.kok, e = umayEski.kok; u.userData.ajan = 'umay'; u.position.copy(e.position); u.rotation.copy(e.rotation); e.parent.add(u); e.visible = false; kisiler.umay.v = cizgi.umay; }   // Umay bu gece yeni takımıyla
  const {THREE, sahne, kamera, kontrol, renderer, hemi, gunes, MOBIL, ustKat, KAYMA, mergeGeometries} = c;
  const SAKIN = matchMedia('(prefers-reduced-motion: reduce)').matches, r = tohum(77), G = new THREE.Group(), temizle = [];
  const V = (...a) => new THREE.Vector3(...a), _o = new THREE.Object3D(), _r = new THREE.Color(), ZEMIN = -.55, SY = ZEMIN + .3;   // SY: sahne üstü
  G.name = 'lansman'; const T0 = {value:0}, PX = {value:1};
  const tuval = (w, h) => { const k = document.createElement('canvas'); k.width = w; k.height = h; return k; };
  const doku = k => { const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

  // ---- sabit süsler: köşe renkli iki büyük parça (mat ve parlak), yani iki çizim ----
  const parca = {}; ['sabit', 'toren', 'parti'].forEach(a => ['mat', 'parlak', 'isik'].forEach(k => { parca[a + k] = []; })); let katman = 'sabit';   // toren: kurdele bölümü, parti: sonrası
  const ekle = (k, g, renk, x = 0, y = 0, z = 0, dön = [0, 0, 0]) => { g = g.index ? g.toNonIndexed() : g; Object.keys(g.attributes).forEach(a => a === 'position' || a === 'normal' || g.deleteAttribute(a)); _o.position.set(x, y, z); _o.rotation.set(...dön); _o.scale.setScalar(1); _o.updateMatrix(); g.applyMatrix4(_o.matrix);
    const n = g.attributes.position.count, a = new Float32Array(n*3); _r.set(renk); for (let i = 0; i < n; i++) _r.toArray(a, i*3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); parca[katman + k].push(g); };
  const kutu = (k, w, h, d, renk, x, y, z, dön) => ekle(k, new THREE.BoxGeometry(w, h, d), renk, x, y, z, dön);
  const cubuk = (k, a, b, rr, renk, seg = 6) => { const u = V(...a), v = V(...b), m = u.clone().add(v).multiplyScalar(.5), g = new THREE.CylinderGeometry(rr, rr, u.distanceTo(v), seg, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), v.clone().sub(u).normalize())); ekle(k, g, renk, m.x, m.y, m.z); };
  // truss (kafes) taşıyıcı: dört boru ve çaprazlar
  const PZ = 13.95, PX0 = 5.1, PY = 7.75;
  function kafes(a, b, en, adim){ const A = V(...a), B = V(...b), L = A.distanceTo(B), dik = Math.abs(B.y - A.y) > .1, kose = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => dik ? [p*en/2, 0, q*en/2] : [0, p*en/2, q*en/2]), n = Math.round(L/adim), nok = (i, k) => { const u = i/n; return [kar(A.x, B.x, u) + kose[k][0], kar(A.y, B.y, u) + kose[k][1], kar(A.z, B.z, u) + kose[k][2]]; };
    for (let k = 0; k < 4; k++){ cubuk('parlak', nok(0, k), nok(n, k), .025, 0x8C929C); for (let i = 0; i < n; i++){ if (k !== 1 || dik) cubuk('parlak', nok(i, k), nok(i + 1, (k + 1) % 4), .011, 0x757B86, 4); } } }
  [-1, 1].forEach(s => { kafes([s*PX0, ZEMIN, PZ], [s*PX0, PY, PZ], .3, .42); kutu('mat', .8, .08, .8, 0x23262C, s*PX0, ZEMIN + .04, PZ); });
  kafes([-PX0 - .15, PY - .15, PZ], [PX0 + .15, PY - .15, PZ], .3, .42);
  // sahne: alçak platform, ön kenarı ışıklı, basamak
  kutu('mat', 7, .3, 2.5, 0x1A2338, 0, ZEMIN + .15, 14.75); kutu('mat', 6.96, .012, 2.46, 0x2A3654, 0, SY + .004, 14.75); kutu('mat', 2.2, .15, .34, 0x1A2338, 0, ZEMIN + .075, 16.17);
  kutu('isik', 7.02, .035, .03, 0xFFB46A, 0, SY - .05, 16.01); [-1, 1].forEach(s => kutu('isik', .03, .035, 2.5, 0xFFB46A, s*3.51, SY - .05, 14.75)); kutu('isik', 2.2, .025, .02, 0xFFB46A, 0, ZEMIN + .13, 16.35);
  katman = 'toren';
  // kırmızı halı: sahneden meydanın dışına
  kutu('mat', 1.9, .012, 7.6, 0xA3142A, 0, ZEMIN + .012, 20.1); kutu('mat', 1.9, .008, 1.9, 0xA3142A, 0, SY + .012, 15.05); kutu('mat', 1.9, .008, .3, 0xA3142A, 0, ZEMIN + .156, 16.17); [-1, 1].forEach(s => kutu('mat', .05, .014, 7.6, 0xD9A441, s*.95, ZEMIN + .0125, 20.1));
  // halı boyunca altın ayaklar ve kadife ip
  [-1, 1].forEach(s => { const z = [17.1, 18.7, 20.3, 21.9, 23.5]; z.forEach(q => { ekle('parlak', new THREE.CylinderGeometry(.13, .15, .03, 18), 0xD9A441, s*1.14, ZEMIN + .015, q); ekle('parlak', new THREE.CylinderGeometry(.022, .022, .92, 8), 0xD9A441, s*1.14, ZEMIN + .48, q); ekle('parlak', new THREE.SphereGeometry(.05, 12, 8), 0xD9A441, s*1.14, ZEMIN + .97, q); });
    for (let i = 0; i < z.length - 1; i++){ const e = new THREE.QuadraticBezierCurve3(V(s*1.14, ZEMIN + .86, z[i]), V(s*1.14, ZEMIN + .42, (z[i] + z[i + 1])/2), V(s*1.14, ZEMIN + .86, z[i + 1])); ekle('mat', new THREE.TubeGeometry(e, 12, .022, 6), 0x8E1226); } });
  // kürsü
  const KX = 1.75, KZ = 15.35; kutu('mat', .62, 1.02, .4, 0x1E2A44, KX, SY + .51, KZ); kutu('parlak', .74, .04, .5, 0xD9A441, KX, SY + 1.04, KZ, [.12, 0, 0]); kutu('isik', .5, .02, .01, 0xFF8A4C, KX, SY + .2, KZ + .206); cubuk('parlak', [KX + .1, SY + 1.05, KZ], [KX + .04, SY + 1.24, KZ - .06], .008, 0x2A2D33, 5); ekle('mat', new THREE.SphereGeometry(.028, 8, 6), 0x15171B, KX + .04, SY + 1.25, KZ - .06);
  // kurdele ayakları
  const RZ = 15.86, RY = SY + .9; [-1, 1].forEach(s => { ekle('parlak', new THREE.CylinderGeometry(.16, .18, .04, 20), 0xD9A441, s*1.45, SY + .02, RZ); ekle('parlak', new THREE.CylinderGeometry(.028, .028, 1.02, 10), 0xD9A441, s*1.45, SY + .52, RZ); ekle('parlak', new THREE.SphereGeometry(.07, 14, 10), 0xD9A441, s*1.45, SY + 1.07, RZ); });
  // kokteyl masaları: örtü, bardaklar, küçük ışık
  const MASA = [[-7.35, 18.6], [7.1, 18.3], [8.6, 19.8]]; MASA.forEach(([x, z]) => { ekle('mat', new THREE.CylinderGeometry(.34, .2, 1.02, 18, 1, true), 0xF4EBDD, x, ZEMIN + .53, z); ekle('mat', new THREE.CylinderGeometry(.36, .36, .03, 22), 0xF7F1E8, x, ZEMIN + 1.05, z); ekle('mat', new THREE.TorusGeometry(.225, .022, 6, 20), 0xFF6B35, x, ZEMIN + .42, z, [Math.PI/2, 0, 0]);
    for (let i = 0; i < 4; i++){ const a = i*1.6 + x, q = .2; ekle('parlak', new THREE.CylinderGeometry(.026, .012, .12, 8), 0xE9CFA0, x + Math.cos(a)*q, ZEMIN + 1.2, z + Math.sin(a)*q); ekle('parlak', new THREE.CylinderGeometry(.004, .02, .08, 6), 0xD8DCE2, x + Math.cos(a)*q, ZEMIN + 1.1, z + Math.sin(a)*q); } ekle('isik', new THREE.SphereGeometry(.045, 10, 8), 0xFFC27A, x, ZEMIN + 1.12, z); });
  katman = 'sabit';
  // zemindeki yukarı ışıklar ve ip lamba direkleri
  const DIREK = [[-8.6, 4.1, 20.2], [8.9, 4.1, 21.2]]; DIREK.forEach(([x, y, z]) => cubuk('parlak', [x, ZEMIN, z], [x, y, z], .04, 0x23262C, 8));
  const YUKARI = [-11.7, -9.1, -6.5, 6.5, 9.1, 11.7]; YUKARI.forEach(x => { kutu('mat', .24, .12, .2, 0x191B20, x, ZEMIN + .2, 13.75); kutu('isik', .18, .02, .14, 0xFFC27A, x, ZEMIN + .265, 13.75); });
  // binanın ışıklı kenarları (LED): katların ön çizgisi
  const LED = [[0, 3.42, 13.12, 26.2], [0, 6.52, .1, 26.2], [0, 9.8, -9, 26.2]];

  const matM = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.72, metalness:0, side:THREE.DoubleSide}), parM = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.26, metalness:.75, envMapIntensity:2.2}), isM = new THREE.MeshBasicMaterial({vertexColors:true, toneMapped:false});
  const katGrup = {toren:new THREE.Group(), parti:new THREE.Group()}; G.add(katGrup.toren, katGrup.parti);

  // ---- balonlar: iki yandan yükselen organik çelenk ----
  let balon; { const yol = s => new THREE.CatmullRomCurve3([[-7.3, -.4, 14.5], [-6.2, .55, 14.45], [-5.5, 2.1, 14.3], [-5.35, 4.2, 14.25], [-5.35, 6.4, 14.2], [-4.7, 7.85, 14.15], [-3, 8.25, 14.1], [-1.4, 8.1, 14.05]].slice(0, s < 0 ? 8 : 7).map(p => V(p[0]*(s < 0 ? 1 : -1), p[1], p[2])));
    const l = [], renk = [RENK.lacivert, RENK.turuncu, RENK.krem, RENK.altin, RENK.krem, RENK.turuncu, 0x2F4270, RENK.sampanya]; [-1, 1].forEach(s => { const e = yol(s), n = MOBIL ? 74 : 150; for (let i = 0; i < n; i++){ const u = (i + r())/n, p = e.getPoint(u), kal = 1.12 - u*.5, a = r()*6.283, b = i % 5 === 0 ? .1 + r()*.05 : .17 + r()*.17*kal, q = (.36*kal - b*.35)*(.6 + r()*.6); l.push([p.x + Math.cos(a)*q, Math.max(ZEMIN + b, p.y + Math.sin(a)*q), p.z + (r() - .3)*.42*kal, b, renk[Math.floor(r()*8)]]); } });
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, MOBIL ? 12 : 20, MOBIL ? 8 : 14), new THREE.MeshStandardMaterial({roughness:.2, metalness:.12, envMapIntensity:2.4}), l.length); l.forEach(([x, y, z, b, k], i) => { _o.position.set(x, y, z); _o.rotation.set(0, 0, 0); _o.scale.set(b, b*1.1, b); _o.updateMatrix(); im.setMatrixAt(i, _o.matrix); im.setColorAt(i, _r.set(k)); }); im.computeBoundingSphere(); G.add(im); balon = im; }

  // ---- ip lambalar: portaldan direklere yelpaze ----
  const parilti = (() => { const k = tuval(64, 64), g = k.getContext('2d'), a = g.createRadialGradient(32, 32, 0, 32, 32, 32); a.addColorStop(0, 'rgba(255,255,255,1)'); a.addColorStop(.22, 'rgba(255,255,255,.42)'); a.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = a; g.fillRect(0, 0, 64, 64); return doku(k); })();
  const ampul = []; { const cizgi = [], ip = (a, b, s) => { const n = Math.round(V(...a).distanceTo(V(...b))/.62); let o = null; for (let i = 0; i <= n; i++){ const u = i/n, p = [kar(a[0], b[0], u), kar(a[1], b[1], u) - Math.sin(u*Math.PI)*s, kar(a[2], b[2], u)]; if (o) cizgi.push(...o, ...p); o = p; if (i && i < n) ampul.push([p[0], p[1] - .07, p[2]]); } };
    ip([-PX0, PY, PZ], DIREK[0], 1); ip([PX0, PY, PZ], DIREK[1], 1); ip([-PX0, PY, PZ], [-12.9, 3.5, 13.2], .5); ip([PX0, PY, PZ], [12.9, 3.5, 13.2], .5); ip([-12.9, 3.5, 13.2], DIREK[0], .8); ip([12.9, 3.5, 13.2], DIREK[1], .8);
    ip([-13, 6.6, .1], [-13, 9.8, -9], .4); ip([13, 6.6, .1], [13, 9.8, -9], .4);
    G.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(cizgi, 3)), new THREE.LineBasicMaterial({color:0x22242A}))); }
  const nokta = (l, renk, boy) => { const p = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(l.flat(), 3)), new THREE.PointsMaterial({map:parilti, size:boy, color:renk, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending})); p.frustumCulled = false; G.add(p); return p; };
  const ampulCekirdek = nokta(ampul, 0xFFE2AE, .3), ampulHale = nokta(ampul, 0xFFA850, 1.15); katGrup.toren.add(nokta(MASA.map(([x, z]) => [x, ZEMIN + 1.14, z]), 0xFFB060, .9));

  // ---- LED şeritleri: dalga gibi akan altın ve turuncu ışık (tek çizim) ----
  const ledU = {t:T0, guc:{value:1}, r1:{value:new THREE.Color(0xFFC27A)}, r2:{value:new THREE.Color(0xFF6B35)}};
  { const g = LED.map(([x, y, z, w]) => new THREE.BoxGeometry(w, .07, .05).toNonIndexed().translate(x, y, z)), b = mergeGeometries(g);
    const m = new THREE.ShaderMaterial({uniforms:ledU, toneMapped:false, vertexShader:'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }',
      fragmentShader:'uniform float t, guc; uniform vec3 r1, r2; varying vec3 vP; void main(){ float d = .5 + .5*sin(abs(vP.x)*.55 - t*1.5 + vP.y*.4); gl_FragColor = vec4(mix(r1, r2, d)*(.55 + .6*d)*guc, 1.); \n#include <colorspace_fragment>\n }'}); const me = new THREE.Mesh(b, m); G.add(me); }

  // ---- ışık huzmeleri ve cephe yıkama ışığı: tek program, iki çizim ----
  const huzmeMat = () => new THREE.ShaderMaterial({uniforms:{guc:{value:1}}, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide, toneMapped:false,
    vertexShader:'varying vec2 vU; varying vec3 vR; varying float vK; void main(){ vU = uv; vR = instanceColor; vec4 q = instanceMatrix*vec4(position, 1.), p = modelViewMatrix*q; vec3 n = normalize(normalMatrix*mat3(instanceMatrix)*normal); vK = abs(dot(n, normalize(-p.xyz))); gl_Position = projectionMatrix*p; }',
    fragmentShader:'uniform float guc; varying vec2 vU; varying vec3 vR; varying float vK; void main(){ float a = pow(1. - vU.y, 1.7)*smoothstep(0., .02, vU.y)*pow(vK, 1.6); gl_FragColor = vec4(vR*a*guc, a); \n#include <colorspace_fragment>\n }'});
  const HN = MOBIL ? 6 : 10, HB = 34, huzme = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.35, .07, HB, MOBIL ? 12 : 20, 1, true).translate(0, HB/2, 0), huzmeMat(), HN); huzme.frustumCulled = false; G.add(huzme);
  const HK = Array.from({length:HN}, (_, i) => { const s = i % 2 ? 1 : -1, k = i >> 1; return k < 2 ? {p:V(s*(PX0 - k*2.4), PY + .1, PZ), s, k} : k < 4 ? {p:V(s*(12.4 - (k - 2)*4.2), k === 2 ? 3.6 : 6.7, k === 2 ? 12.9 : .2), s, k} : {p:V(s*7.5, 10, -9), s, k}; });
  HK.forEach((h, i) => huzme.setColorAt(i, _r.set([0xFFD9A8, 0xFFB071, 0x8FB4FF, 0xFFD9A8, 0xFF9A66][h.k])));
  const yika = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.15, .12, 3.7, 14, 1, true).translate(0, 1.85, 0), huzmeMat(), YUKARI.length); yika.frustumCulled = false; YUKARI.forEach((x, i) => { _o.position.set(x, ZEMIN + .26, 13.72); _o.rotation.set(-.12, 0, 0); _o.scale.set(1, 1, .35); _o.updateMatrix(); yika.setMatrixAt(i, _o.matrix); yika.setColorAt(i, _r.set(i % 2 ? 0xFF9A5A : 0xFFC98C)); }); G.add(yika);
  // Umay'ın üstüne düşen sahne ışığı ve yerdeki lekesi
  const spot = new THREE.InstancedMesh(new THREE.CylinderGeometry(.05, .75, 1, 20, 1, true).translate(0, -.5, 0), huzmeMat(), 1); spot.setColorAt(0, _r.set(0xFFF0D8)); spot.frustumCulled = false; G.add(spot);
  spot.geometry.attributes.uv.array.forEach((_, i, a) => { if (i % 2) a[i] = 1 - a[i]; });
  const leke = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6).rotateX(-Math.PI/2), new THREE.MeshBasicMaterial({map:parilti, color:0xFFE9C8, transparent:true, opacity:.5, depthWrite:false, blending:THREE.AdditiveBlending})); G.add(leke);

  // ---- LED ekran ----
  const EW = MOBIL ? 768 : 1280, EH = EW*.375, ekranC = tuval(EW, EH), ekranT = doku(ekranC), EKX = 8.6, EKY = EKX*.375;
  const ekran = new THREE.Mesh(new THREE.PlaneGeometry(EKX, EKY), new THREE.MeshBasicMaterial({map:ekranT, toneMapped:false})); ekran.position.set(0, 5.72, PZ + .2); G.add(ekran);
  { const k = new THREE.Mesh(new THREE.BoxGeometry(EKX + .16, EKY + .16, .1), matM); k.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(k.geometry.attributes.position.count*3).fill(.012), 3)); k.position.set(0, 5.72, PZ + .13); G.add(k); }
  const ekranHale = new THREE.Mesh(new THREE.PlaneGeometry(13, 7), new THREE.MeshBasicMaterial({map:parilti, color:0x3A5C9E, transparent:true, opacity:.28, depthWrite:false, blending:THREE.AdditiveBlending})); ekranHale.position.set(0, 5.5, PZ + .32); G.add(ekranHale);
  const logo = new Image(); await new Promise(z => { logo.onload = logo.onerror = z; logo.src = c.logo; });
  const kursuC = tuval(256, 256), kursuT = doku(kursuC), simge = new Image(); { const g = kursuC.getContext('2d'); g.fillStyle = '#1E2A44'; g.fillRect(0, 0, 256, 256); await new Promise(z => { simge.onload = simge.onerror = z; simge.src = c.simge; }); if (simge.naturalWidth){ const k = 190/Math.max(simge.naturalWidth, simge.naturalHeight); g.drawImage(simge, 128 - simge.naturalWidth*k/2, 128 - simge.naturalHeight*k/2, simge.naturalWidth*k, simge.naturalHeight*k); } }
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(.46, .46), new THREE.MeshBasicMaterial({map:kursuT})); p.position.set(KX, SY + .62, KZ + .205); katGrup.toren.add(p); }
  // logonun kendi zemin dikdörtgeni ekranda görünmesin: köşe rengi saydamlaştırılır
  const logoSaf = (() => { if (!logo.naturalWidth) return null; const w = 1000, h = Math.round(w*logo.naturalHeight/logo.naturalWidth), k = tuval(w, h), g = k.getContext('2d', {willReadFrequently:true}); g.drawImage(logo, 0, 0, w, h); try { const o = g.getImageData(0, 0, w, h), d = o.data, z = [d[8*w*4 + 32], d[8*w*4 + 33], d[8*w*4 + 34], d[8*w*4 + 35]]; if (z[3] > 200) for (let i = 0; i < d.length; i += 4) d[i + 3] = Math.min(d[i + 3], Math.max(0, (Math.abs(d[i] - z[0]) + Math.abs(d[i + 1] - z[1]) + Math.abs(d[i + 2] - z[2]) - 14)*1.6)); g.putImageData(o, 0, 0); } catch {} return k; })();
  let ekranIz = '';
  function ekranCiz(T){
    const g = ekranC.getContext('2d'), kal = Math.max(0, -T), sn = Math.ceil(kal), canli = MOBIL ? 5 : 12, iki = n => String(n).padStart(2, '0'); let hal, iz;
    if (T < 0) hal = sn <= 60 ? 'son' : 'bekle'; else if (T < SURE.konusma) hal = 'hos'; else if (T < SURE.kararma) hal = 'soz'; else if (T < SURE.sayim) hal = 'kara'; else if (T < SURE.kurdele) hal = 'say'; else if (T < SURE.fisek) hal = 'acildi'; else if (T < SURE.kapanis) hal = 'logo'; else if (T < PARTI.bas) hal = 'kapanis'; else if (T >= PARTI.eglence) hal = T < PARTI.eglence + 40 || Math.floor(T/12) % 2 ? 'veda' : 'kapanis'; else if (halayMi(T)) hal = 'halay'; else if (danslaMi(T)) hal = 'dans'; else hal = Math.floor(T/12) % 3 ? 'parti' : 'kapanis';
    const satir = hal === 'soz' ? SAHNE.filter(k => k[0] <= T + .4).at(-1) : null; iz = hal + (T < 0 ? sn : satir ? satir[0] : '') + '|' + Math.floor(T*canli); if (iz === ekranIz) return; ekranIz = iz;
    const W = EW, H = EH, b = H/480, zemin = g.createLinearGradient(0, 0, W, H); zemin.addColorStop(0, '#0D1630'); zemin.addColorStop(.55, '#1E2A44'); zemin.addColorStop(1, hal === 'acildi' ? '#8A3416' : '#2C2344'); g.fillStyle = zemin; g.fillRect(0, 0, W, H);
    const yaz = (y, x, yy, boy, renk = '#F7F1E8', agir = 800, hiza = 'center') => { g.font = `${agir} ${boy*b}px "Plus Jakarta Sans", Inter, Arial`; g.textAlign = hiza; g.textBaseline = 'middle'; g.fillStyle = renk; g.fillText(y, x, yy); };
    const logoCiz = (yy, w, a = 1) => { if (!logoSaf) return; const h = w*logoSaf.height/logoSaf.width; g.globalAlpha = a; g.drawImage(logoSaf, W/2 - w/2, yy - h/2, w, h); g.globalAlpha = 1; };
    if (hal !== 'kara'){ g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++){ g.beginPath(); for (let x = 0; x <= W; x += W/48){ const y = H*(.62 + i*.07) + Math.sin(x/W*6.28*(1 + i*.23) + T*(.5 + i*.13) + i)*H*(.07 + i*.012); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = ['rgba(255,107,53,.42)', 'rgba(232,176,74,.34)', 'rgba(111,168,255,.28)', 'rgba(255,107,53,.2)', 'rgba(247,241,232,.14)'][i]; g.lineWidth = (3.4 - i*.4)*b; g.stroke(); } g.globalCompositeOperation = 'source-over'; }
    if (hal === 'bekle'){ logoCiz(H*.27, W*.42); yaz('AÇILIŞA KALAN', W/2, H*.52, 34, '#E9CFA0', 700); yaz(sn >= 3600 ? `${Math.floor(sn/3600)}:${iki(Math.floor(sn/60) % 60)}:${iki(sn % 60)}` : `${iki(Math.floor(sn/60))}:${iki(sn % 60)}`, W/2, H*.76, 138); }
    else if (hal === 'son'){ yaz('BAŞLIYORUZ', W/2, H*.2, 42, '#E9CFA0', 700); yaz(String(sn), W/2, H*.6, 250); }
    else if (hal === 'hos'){ const u = yum(ara(T, 0, 3)); logoCiz(H*.4, W*.56, u); yaz('CANLI AÇILIŞ GECESİ', W/2, H*.72, 44, '#FFB37E', 700); }
    else if (hal === 'soz'){ yaz(satir[4], W/2, H*.42, satir[4].length > 17 ? 84 : 98); const ad = ADRES[satir[2]]; yaz(ad ? ad[0] : 'Umay · Yapay zekâ yöneticisi', W/2, H*.68, ad ? 58 : 36, '#FFB37E', 700); }
    else if (hal === 'kara'){ const u = ara(T, SURE.kararma, SURE.sayim); g.fillStyle = '#05080F'; g.fillRect(0, 0, W, H); const w = W*.8*u, a = g.createLinearGradient(W/2 - w/2, 0, W/2 + w/2, 0); a.addColorStop(0, 'rgba(255,107,53,0)'); a.addColorStop(.5, '#FFD9A8'); a.addColorStop(1, 'rgba(255,107,53,0)'); g.fillStyle = a; g.fillRect(W/2 - w/2, H/2 - 2.5*b, w, 5*b); }
    else if (hal === 'say'){ const k = Math.max(1, Math.ceil(SURE.kurdele - T)), f = 1 - (SURE.kurdele - T - k + 1); g.fillStyle = 'rgba(5,8,15,.55)'; g.fillRect(0, 0, W, H); g.strokeStyle = '#FF6B35'; g.lineWidth = 14*b; g.lineCap = 'round'; g.beginPath(); g.arc(W/2, H/2, H*.41, -Math.PI/2, -Math.PI/2 + 6.283*(1 - f)); g.stroke(); yaz(String(k), W/2, H*.53, 290 - f*24); }
    else if (hal === 'acildi'){ yaz('AÇILDIK!', W/2, H*.42, 170); yaz('Hayırlı, uğurlu olsun', W/2, H*.75, 48, '#FFD9A8', 700); }
    else if (hal === 'logo') logoCiz(H*.45, W*.62);
    else if (hal === 'halay' || hal === 'dans' || hal === 'parti'){ const n = 32, bw = W/n; for (let i = 0; i < n; i++){ const v = (Math.sin(T*(3.1 + i % 5) + i*1.7)*.5 + .5)*(.35 + .65*Math.sin((i + .5)/n*Math.PI)), hh = H*(.08 + .3*v*(hal === 'parti' ? .5 : 1)); g.fillStyle = ['#FF6B35', '#E8B04A', '#3C5FB0'][i % 3]; g.globalAlpha = .75; g.fillRect(i*bw + bw*.18, H - hh, bw*.64, hh); } g.globalAlpha = 1;
      if (hal === 'parti'){ yaz('Bu gece kutluyoruz', W/2, H*.33, 92); yaz('Kozamızdan güzel işler çıksın', W/2, H*.58, 48, '#FFB37E', 700); } else if (hal === 'halay') yaz('HALAY ZAMANI', W/2, H*.4, 128); else logoCiz(H*.38, W*.6); }
    else if (hal === 'veda'){ yaz('TEŞEKKÜR EDERİZ', W/2, H*.4, 112); yaz('İyi ki geldiniz', W/2, H*.68, 58, '#FFB37E', 700); }
    else { logoCiz(H*.24, W*.36); yaz('7/24 açığız', W/2, H*.54, 128); yaz('kozaajans.com', W/2, H*.8, 46, '#FFB37E', 700); }
    // LED yüzeyi: ince piksel çizgisi
    if (!MOBIL){ g.fillStyle = 'rgba(0,0,0,.13)'; for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 1); }
    ekranT.needsUpdate = true;
  }

  // ---- kurdele: iki yarım, makas gelince ortadan ayrılıp düşer; büyük fiyonk ----
  const kurdeleU = {t:T0, k:{value:0}}, kurdeleMat = new THREE.MeshStandardMaterial({color:0xE2521F, roughness:.36, side:THREE.DoubleSide, envMapIntensity:1.6, emissive:0x5A1804, emissiveIntensity:.5});
  kurdeleMat.onBeforeCompile = s => { Object.assign(s.uniforms, {uT:kurdeleU.t, uK:kurdeleU.k}); s.vertexShader = 'uniform float uT, uK;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position; { float yan = sign(position.x + 1e-5), u = 1. - abs(position.x)/1.45;
      transformed.z += sin(position.x*5. + uT*1.6)*.018*(1. - uK); transformed.y -= (1. - pow(abs(position.x)/1.45, 2.))*.06;
      float a = uK*1.46*(.35 + .65*u), boy = (1.45 - abs(position.x)); transformed.x = yan*(1.45 - boy*cos(a)) ; transformed.y -= boy*sin(a); transformed.z += sin(boy*6. + uT*2.)*.05*uK*u; }`); };
  const kurdele = new THREE.Group(); { const g = [-1, 1].map(s => new THREE.PlaneGeometry(1.45, .17, 26, 2).translate(s*.725, 0, 0)); g.forEach(q => kurdele.add(new THREE.Mesh(q, kurdeleMat))); kurdele.position.set(0, RY, RZ); katGrup.toren.add(kurdele); }
  const fiyonk = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({color:0xE8B04A, roughness:.3, metalness:.35, side:THREE.DoubleSide, envMapIntensity:2}), p = []; for (const s of [-1, 1]){ const e = new THREE.CatmullRomCurve3([[0, 0, 0], [s*.2, .15, .06], [s*.36, .06, .09], [s*.2, -.09, .06], [0, 0, 0]].map(q => V(...q))), n = 22, po = [], ix = []; for (let i = 0; i <= n; i++){ const q = e.getPoint(i/n), w = .075*Math.sin(Math.PI*Math.min(1, .2 + Math.min(i, n - i)/n*1.6)); po.push(q.x, q.y, q.z - w, q.x, q.y, q.z + w); if (i < n) ix.push(i*2, i*2 + 1, i*2 + 2, i*2 + 1, i*2 + 3, i*2 + 2); } const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(po, 3)); g.setIndex(ix); g.computeVertexNormals(); p.push(g.toNonIndexed());
      const u = new THREE.PlaneGeometry(.11, .5, 1, 6).translate(0, -.27, .05).rotateZ(s*.32); u.deleteAttribute('uv'); p.push(u.toNonIndexed()); } const d = new THREE.SphereGeometry(.06, 10, 8); d.deleteAttribute('uv'); p.push(d.toNonIndexed()); fiyonk.add(new THREE.Mesh(mergeGeometries(p), m)); katGrup.toren.add(fiyonk); }
  // altın makas
  const makas = new THREE.Group(), kol = [-1, 1].map(s => { const g = [new THREE.BoxGeometry(.035, .46, .012).translate(0, .25, s*.007), new THREE.TorusGeometry(.075, .016, 8, 18).translate(s*.05, -.16, 0), new THREE.BoxGeometry(.03, .12, .012).translate(s*.012, -.04, s*.007)].map(q => { const n = q.toNonIndexed(); n.deleteAttribute('uv'); return n; }), m = new THREE.Mesh(mergeGeometries(g), new THREE.MeshStandardMaterial({color:0xE8B04A, roughness:.2, metalness:.85, envMapIntensity:2.6})); makas.add(m); return m; }); makas.rotation.x = Math.PI/2 - .2; makas.scale.setScalar(1.25); G.add(makas);

  // ---- havai fişek: bütün hesap ekran kartında, her karede yalnız etkin mermilerin yeri yollanır ----
  const FN = MOBIL ? 7 : 12, FD = MOBIL ? 150 : 300, FI = MOBIL ? 5 : 10, fu = {A:{value:Array.from({length:FN}, () => new THREE.Vector4(0, 0, 0, -9))}, B:{value:Array.from({length:FN}, () => new THREE.Vector4())}, C:{value:Array.from({length:FN}, () => new THREE.Color())}, D:{value:Array.from({length:FN}, () => new THREE.Color())}, px:PX};
  { // marka kelebeği ve "7/24" için nokta bulutu
    const sekil = ciz => { const k = tuval(160, 100), g = k.getContext('2d', {willReadFrequently:true}); g.fillStyle = '#fff'; ciz(g); const d = g.getImageData(0, 0, 160, 100).data, l = []; for (let y = 0; y < 100; y++) for (let x = 0; x < 160; x++) if (d[(y*160 + x)*4 + 3] > 128) l.push([(x - 80)/50, (50 - y)/50]); const o = [], q = tohum(5); for (let i = 0; i < FD; i++){ let en = null, ed = -1; for (let j = 0; j < 14; j++){ const a = l[Math.floor(q()*l.length)]; let m = 9; for (const b of o) m = Math.min(m, (a[0] - b[0])**2 + (a[1] - b[1])**2); if (m > ed){ ed = m; en = a; } } o.push(en); } return o; };
    const kel = sekil(g => { g.lineWidth = 7; g.strokeStyle = '#fff'; for (const s of [-1, 1]){ g.save(); g.translate(80, 50); g.scale(s, 1); g.beginPath(); g.moveTo(3, 2); g.bezierCurveTo(18, -48, 62, -52, 58, -20); g.bezierCurveTo(56, 2, 24, 8, 3, 4); g.moveTo(3, 6); g.bezierCurveTo(26, 8, 48, 16, 40, 34); g.bezierCurveTo(30, 48, 8, 30, 3, 8); g.stroke(); g.restore(); } }), yazi = sekil(g => { g.font = '800 70px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('7/24', 80, 54, 158); });
    const n = FN*FD*FI, yon = new Float32Array(n*4), bil = new Float32Array(n*4), sk = new Float32Array(n*2), q = tohum(11); let j = 0;
    for (let s = 0; s < FN; s++) for (let i = 0; i < FD; i++){ const y = 1 - 2*(i + .5)/FD, rr = Math.sqrt(1 - y*y), a = i*2.39996 + s, h = .88 + q()*.14, rn = i === 0 ? 2 : q(); for (let k = 0; k < FI; k++, j++){ yon.set([Math.cos(a)*rr*h, y*h, Math.sin(a)*rr*h, rn], j*4); bil.set([s, k/FI, ...kel[i]], j*4); sk.set(yazi[i], j*2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n*3), 3)); g.setAttribute('yon', new THREE.BufferAttribute(yon, 4)); g.setAttribute('bil', new THREE.BufferAttribute(bil, 4)); g.setAttribute('sk', new THREE.BufferAttribute(sk, 2));
    const m = new THREE.ShaderMaterial({uniforms:{...fu, doku:{value:parilti}}, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, toneMapped:false,
      vertexShader:`uniform vec4 A[${FN}], B[${FN}]; uniform vec3 C[${FN}], D[${FN}]; uniform float px; attribute vec4 yon, bil; attribute vec2 sk; varying vec4 vC; varying float vB;
      void main(){ float buyuk = 0.; int s = int(bil.x + .5); vec4 a = A[s], b = B[s]; float tur = b.x, R = 15.5*b.y, t = a.w, rn = yon.w, k = bil.y, al = 0., boy = 0.; vec3 p = a.xyz, r = C[s];
        if (t > -${YUKSELIS.toFixed(1)} && t < b.z){
          if (t < 0. || (t - k*.3 < 0. && rn < .1)){ // yükselen kuyruk
            if (rn < .1 || rn > 1.5){ float u = clamp((t + ${YUKSELIS.toFixed(1)} - k*.34 - rn*1.6*step(rn, 1.))/${YUKSELIS.toFixed(1)}, 0., 1.), e = 1. - (1. - u)*(1. - u); p = mix(vec3(a.x*.82, 1., a.z), a.xyz, e); p.x += sin(u*22. + b.w)*.12*k; al = (1. - k)*.75*step(.001, u)*step(t, .05); boy = .36*(1. - k*.6); r = vec3(1., .74, .38); } }
          else if (rn > 1.5){ if (k < .01){ al = exp(-t*6.5)*.2 + .08*(1. - t/b.z); boy = R*1.5*(.5 + min(t*2., .5)); buyuk = 1.; } }
          else { float iz = tur > 5.5 ? .1 : tur > 3.5 && tur < 4.5 ? .55 : tur > 1.5 && tur < 2.5 ? 1.05 : tur > .5 && tur < 1.5 ? .5 : .2, q = max(0., t - k*iz*min(1., t*1.6)); vec3 d = yon.xyz; float su = 2.1, yer = 1.5;
            if (tur > 6.5){ d = vec3(sk*vec2(1.05, 1.15), yon.z*.04); su = 3.4; yer = .16; } else if (tur > 5.5){ d = vec3(bil.zw, yon.z*.04); su = 3.; yer = .22; }
            else if (tur > 4.5) d *= .92; else if (tur > 3.5){ float g1 = floor(rn*11.)*.5712; d = normalize(vec3(cos(g1), .35 + .45*sin(g1*3.), sin(g1)))*(.42 + .58*fract(rn*173.)) + yon.xyz*.035; yer = 2.; } else if (tur > 2.5){ float g2 = rn*6.2832; d = vec3(cos(g2), sin(g2)*.42 + .1*cos(g2), sin(g2)*.9); } else if (tur > 1.5){ su = 1.35; yer = 1.25; d.y = d.y*.75 + .22; }
            float f = 1. - exp(-su*q); p += d*R*f; p.y -= yer*q*q*(1. - .18*min(q, 3.)) ; float o = t/b.z; al = pow(1. - o, tur > 1.5 && tur < 2.5 ? 1.1 : 1.5)*pow(1. - k, 1.3);
            float tit = fract(sin(rn*431.7 + floor(t*9.)*7.13)*4375.5); if (tur > 4.5 && tur < 5.5) al *= o > .3 ? step(.45, tit)*1.6 : 1.; else if (o > .55) al *= .55 + .7*tit; if (tur > 5.5) al = (1. - smoothstep(.62, 1., o))*(1. - k)*(.75 + .35*tit);
            r = mix(vec3(1., .95, .86), mix(C[s], D[s], step(.68, rn)*step(tur, 1.5) + smoothstep(.35, 1., o)*step(1.5, tur)*.7), smoothstep(0., .16, t)); boy = (.4 + .16*fract(rn*17.))*(1. - k*.62)*(tur > 5.5 ? 1.25 : 1.); } }
        vB = buyuk; vC = vec4(r*1.25, clamp(al, 0., 1.)); vec4 mv = modelViewMatrix*vec4(p, 1.); gl_Position = al < .004 ? vec4(2., 2., 2., 1.) : projectionMatrix*mv; gl_PointSize = clamp(boy*px/max(1., -mv.z), ${MOBIL ? '2.8' : '1.8'}, 520.); }`,
      fragmentShader:'uniform sampler2D doku; varying vec4 vC; varying float vB; void main(){ float a = texture2D(doku, gl_PointCoord).a; if (vB > .5){ float d = max(0., 1. - 2.*length(gl_PointCoord - .5)); a = d*d*d; } gl_FragColor = vec4(mix(vC.rgb, vec3(1.), smoothstep(.75, 1., a)*.38*(1. - vB))*a*vC.a, 1.); \n#include <colorspace_fragment>\n }'});
    const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 5; G.add(p); G.userData.fisek = p; }
  // ---- gökte logo: patlayan mermilerin kıvılcımları simgeyi ve yazıyı çizer, bekler, süzülüp söner ----
  const logoU = {t:{value:-9}, olc:{value:1}, px:PX, doku:{value:parilti}}; let logoP = null;
  const logoKur = () => { if (logoP) return; const W = 900, H = 560, k = tuval(W, H), g = k.getContext('2d', {willReadFrequently:true}), KR = '#FFF1DC', TU = '#FF4E14';
    g.save(); g.translate(W/2 - 155, 0); g.scale(3.1, 3.1); [[KR, 'M47 48 C 34 8, 4 14, 9 40 C 13 58, 34 58, 47 48 Z M47 53 C 34 58, 16 68, 22 84 C 28 96, 45 82, 47 53 Z'], [TU, 'M53 48 C 66 8, 96 14, 91 40 C 87 58, 66 58, 53 48 Z M53 53 C 66 58, 84 68, 78 84 C 72 96, 55 82, 53 53 Z']].forEach(([r, d]) => { g.fillStyle = r; g.fill(new Path2D(d)); });
    g.globalCompositeOperation = 'destination-out'; g.lineWidth = 3.4; g.beginPath(); g.rect(0, 0, 50, 100); g.clip(); ['M0 30 Q 30 22 52 36', 'M0 44 Q 30 36 52 50', 'M0 64 Q 30 58 52 70', 'M0 78 Q 30 72 52 84'].forEach(d => g.stroke(new Path2D(d))); g.restore();
    g.font = '800 166px "Plus Jakarta Sans", Arial, sans-serif'; g.textBaseline = 'alphabetic'; const a = g.measureText('koza').width, b = g.measureText('ajans').width, o = 26, s = Math.min(1, (W - 16)/(a + o + b)); g.save(); g.translate(W/2, 480); g.scale(s, s); g.fillStyle = KR; g.fillText('koza', -(a + o + b)/2, 0); g.fillStyle = TU; g.fillText('ajans', -(a + o + b)/2 + a + o, 0); g.restore();
    const d = g.getImageData(0, 0, W, H).data, q = tohum(77), yer = [], renk = [], cik = [], rast = [], ad = MOBIL ? 9 : 6.2; for (let y = 0; y < H; y += ad) for (let x = 0; x < W; x += ad){ const px = Math.min(W - 1, Math.floor(x + q()*ad*.7)), py = Math.min(H - 1, Math.floor(y + q()*ad*.7)), i = (py*W + px)*4; if (d[i + 3] < 128) continue; yer.push((px - W/2)/W, (H/2 - py)/W, (q() - .5)*.006); _r.setRGB(d[i]/255, d[i + 1]/255, d[i + 2]/255, THREE.SRGBColorSpace).toArray(renk, renk.length); if (py < 310) cik.push(0, .14); else cik.push(px < W/2 ? -.25 : .25, -.17); rast.push(q(), q()); }
    const ge = new THREE.BufferGeometry(); [['position', yer, 3], ['renk', renk, 3], ['cik', cik, 2], ['rast', rast, 2]].forEach(([n, l, e]) => ge.setAttribute(n, new THREE.Float32BufferAttribute(l, e)));
    logoP = new THREE.Points(ge, new THREE.ShaderMaterial({uniforms:logoU, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, toneMapped:false,
      vertexShader:`uniform float t, olc, px; attribute vec3 renk; attribute vec2 cik, rast; varying vec4 vC; void main(){ float f = 1. - exp(-3.1*max(0., t - rast.y*.12)), d = max(0., t - 5.7 - rast.x*.5); vec3 p = vec3(mix(cik, position.xy, f), position.z)*olc; p.x += sin(t*1.3 + rast.x*40.)*.05; p.y += sin(f*3.14159)*1.6*(rast.x - .3) - d*d*1.5;
        float pir = .72 + .5*fract(sin(rast.y*431.7 + floor(t*8. + rast.x*8.)*7.13)*4375.5); vC = vec4(mix(vec3(1., .95, .86), renk, smoothstep(.1, .9, t))*.8, step(0., t)*pir*(1. - smoothstep(.1, 1.5, d))); vec4 mv = modelViewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*mv; gl_PointSize = max(${MOBIL ? '2.6' : '2.'}, olc*${MOBIL ? '.0165' : '.0115'}*px/max(1., -mv.z)); }`,
      fragmentShader:'uniform sampler2D doku; varying vec4 vC; void main(){ float a = texture2D(doku, gl_PointCoord).a; gl_FragColor = vec4(mix(vC.rgb, vec3(1.), smoothstep(.85, 1., a)*.12)*a*vC.a, 1.); \n#include <colorspace_fragment>\n }'}));
    logoP.position.set(0, 35, -34); logoP.frustumCulled = false; logoP.renderOrder = 5; logoP.visible = false; G.add(logoP); };
  const logoGuncelle = T => { if (!logoP) return; const t = T - FZ(LOGO_T); logoP.visible = t > 0 && t < 8; logoU.t.value = t; logoU.olc.value = kamera.aspect < 1 ? Math.max(25, 66*kamera.aspect) : 46; };
  // program telefonda seyrekleşir; mermiler sırayla boş yuvaya oturur (her cihazda aynı sıra)
  const LISTE = PROGRAM.filter(q => !MOBIL || q[7]);
  const kutlamaMermi = n => { const q = tohum(9000 + n); return [SURE.son + 12 + n*48, [1, 0, 2, 3][n % 4], (q() - .5)*30, 27 + q()*8, [0xFF7A3A, 0xFFC45A, 0x6FA8FF, 0xFFF1DC][Math.floor(q()*4)], 0xFFF1DC, 1, 1]; };
  // kapanış: halayın son anında ve hemen ardından art arda mermiler
  const FINAL = Array.from({length:MOBIL ? 12 : 18}, (_, n) => { const q = tohum(700 + n); return [PARTI.eglence - 5 + n*(MOBIL ? 1.5 : 1), [1, 3, 0, 5, 2, 4][n % 6], (n % 2 ? 1 : -1)*(4 + q()*17), 25 + q()*10, [0xFF7A3A, 0xFFC45A, 0x6FA8FF, 0xFFF1DC][n % 4], 0xFFF1DC, 1.05, 1]; });
  let parlama = 0; const parRenk = new THREE.Color();
  function fisekGuncelle(T, dt){
    let n = 0, f = 0; const dar = kamera.aspect < 1 ? .56 : 1; parRenk.setRGB(1, .8, .6);
    const koy = q => { const t = T - q[0]; if (n >= FN || t <= -YUKSELIS || t >= OMUR[q[1]]) return; const w = dar < 1 && q[1] > 5 ? .78 : 1; fu.A.value[n].set(q[2]*dar, q[3], -34 - Math.abs(q[2])*.12, t); fu.B.value[n].set(q[1], q[6]*(dar < 1 ? 1.12 : 1)*w, OMUR[q[1]], q[0] % 7); fu.C.value[n].set(q[4]); fu.D.value[n].set(q[5]); if (t > 0 && t < .8){ const a = Math.exp(-t*5)*q[6]; if (a > f) parRenk.set(q[4]); f = Math.max(f, a); } n++; };
    if (T > SURE.kurdele - 2 && T < SURE.son) LISTE.forEach(koy); else if (T > PARTI.eglence - 9 && T < PARTI.eglence + 19) FINAL.forEach(koy); else if (T >= SURE.son + 8 && !(T >= PARTI.bas && T < PARTI.kes)){ const k = Math.floor((T - SURE.son - 12)/48); [k, k + 1].forEach(i => i >= 0 && koy(kutlamaMermi(i))); }
    for (let i = n; i < FN; i++) fu.A.value[i].w = -9; G.userData.fisek.visible = n > 0; parlama += (f - parlama)*Math.min(1, dt*(f > parlama ? 9 : 4)); return n;
  }

  // ---- konfeti ve soğuk kıvılcım çeşmeleri ----
  const KN = MOBIL ? 800 : 2400, kofU = {T:T0, px:PX, bas:{value:0}}, kof = (() => { const q = tohum(21), a = new Float32Array(KN*4), b = new Float32Array(KN*4), rr = new Float32Array(KN*3), R = [RENK.turuncu, RENK.altin, RENK.krem, 0x6FA8FF, RENK.sampanya, 0xE2521F]; for (let i = 0; i < KN; i++){ const k = i % 5, s = i % 2 ? 1 : -1; if (k < 3){ const dal = Math.floor(q()*q()*3.2)*3; a.set([s*3.3, SY + .3, 15.9, dal + q()*.35], i*4); b.set([-s*(q()*8 - 1.6), .8 + q()*8.5, .2 + q()*q()*11, q()], i*4); } else { a.set([(q() - .5)*9, 7.3, 14.4, q()*11], i*4); b.set([(q() - .5)*5, .2 + q()*1.6, .5 + q()*12, q()], i*4); } /* üç top atışı ve kemerden yağış */ _r.set(R[Math.floor(q()*6)]).toArray(rr, i*3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(KN*3), 3)); g.setAttribute('a', new THREE.BufferAttribute(a, 4)); g.setAttribute('b', new THREE.BufferAttribute(b, 4)); g.setAttribute('renk', new THREE.BufferAttribute(rr, 3));
    const p = new THREE.Points(g, new THREE.ShaderMaterial({uniforms:kofU, vertexShader:`uniform float bas, px; attribute vec4 a, b; attribute vec3 renk; varying vec3 vR; varying vec4 vS;
      void main(){ float t = bas - a.w; vec3 p = vec3(0., -99., 0.); if (t > 0.){ float f = (1. - exp(-1.7*t))/1.7; p = a.xyz + b.xyz*f*1.5; float v = .85 + b.w*.75; p.y -= v*max(0., t - (1. - exp(-1.7*t))/1.7); p.x += sin(t*2.1 + b.w*40.)*.22*min(t, 1.); p.z += cos(t*1.7 + b.w*70.)*.2*min(t, 1.); p.y = max(p.y, ${(ZEMIN + .03).toFixed(2)}); }
      float yer = step(p.y, ${(ZEMIN + .04).toFixed(2)}), dn = mix(t*(3. + b.w*6.) + b.w*30., b.w*30., yer); vS = vec4(cos(dn*.7), sin(dn*.7), mix(.2 + .8*abs(sin(dn)), .35, yer), 1. - smoothstep(24., 30., t)); vR = renk*(.62 + .55*abs(sin(dn))); vec4 m = modelViewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*m; gl_PointSize = clamp((.15 + .09*b.w)*px/max(.4, -m.z), 2.2, 34.); }`,
      fragmentShader:'varying vec3 vR; varying vec4 vS; void main(){ vec2 q = gl_PointCoord - .5; q = mat2(vS.x, vS.y, -vS.y, vS.x)*q; if (abs(q.x) > .42*vS.z || abs(q.y) > .27 || vS.w < .02) discard; gl_FragColor = vec4(vR, 1.); \n#include <colorspace_fragment>\n }'})); p.frustumCulled = false; G.add(p); return p; })();
  const CX = [-3, -2.1, 2.1, 3], CN = MOBIL ? 55 : 150, cesU = {T:T0, px:PX, guc:{value:0}, doku:{value:parilti}}, cesme = (() => { const q = tohum(31), n = CX.length*CN, a = new Float32Array(n*4), b = new Float32Array(n*2); for (let i = 0; i < n; i++){ const an = q()*6.283, s = q()*.62; a.set([CX[i % CX.length], Math.cos(an)*s, Math.sin(an)*s, q()], i*4); b.set([.75 + q()*.5, 4.6 + q()*2.6], i*2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n*3), 3)); g.setAttribute('a', new THREE.BufferAttribute(a, 4)); g.setAttribute('b', new THREE.BufferAttribute(b, 2));
    const p = new THREE.Points(g, new THREE.ShaderMaterial({uniforms:cesU, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, toneMapped:false, vertexShader:`uniform float T, px, guc; attribute vec4 a; attribute vec2 b; varying vec4 vC; void main(){ float u = fract(T/b.x + a.w), t = u*b.x; vec3 p = vec3(a.x + a.y*t, ${SY.toFixed(2)} + b.y*guc*t - 4.6*t*t, 15.9 + a.z*t); float al = guc*(1. - u)*smoothstep(0., .04, u); vC = vec4(mix(vec3(1., .82, .5), vec3(1., .42, .1), u), al*.8); vec4 m = modelViewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*m; gl_PointSize = clamp((.075 - .03*u)*px/max(.4, -m.z), 1.4, 26.); }`,
      fragmentShader:'uniform sampler2D doku; varying vec4 vC; void main(){ gl_FragColor = vec4(vC.rgb*vC.a*texture2D(doku, gl_PointCoord).a*1.5, 1.); \n#include <colorspace_fragment>\n }'})); p.frustumCulled = false; G.add(p); return p; })();

  // ---- parti bölümü ve katmanların birleştirilmesi ----
  const parti = partiKur({...c, kisiler, SAKIN}, {kat:a => { katman = a; }, ekle, kutu, nokta, parilti, G, tuval, doku, logo:logoSaf, r, balon, mergeGeometries});
  Object.entries(parca).forEach(([ad, l]) => { if (!l.length) return; const [, a, k] = ad.match(/^(sabit|toren|parti)(.*)$/), me = new THREE.Mesh(mergeGeometries(l), {mat:matM, parlak:parM, isik:isM}[k]); l.forEach(g => g.dispose()); (katGrup[a] || G).add(me); });

  // sahneye girmeden önce ekran kartı programları hazırlanır: gösteri takılarak başlamaz
  kontrol.enabled = kontrol.enabled; await Promise.race([renderer.compileAsync(G, kamera, sahne).catch(() => {}), new Promise(z => setTimeout(z, 12000))]);
  G.traverse(o => { [].concat(o.material || []).forEach(m => { if (m.map?.image?.width) renderer.initTexture(m.map); }); o.raycast = () => {}; });

  // ---------- Konuklar: ofisin ajanları meydana iner ----------
  const YER = {umay:[KX, 14.95, 0], kurucu:[.62, 14.85, .1], yonetici:[-1.2, 14.9, .25], sekreter:[-2, 15.1, .35],
    'satis-asistani':[-1.75, 17.5, 2.75], 'pazarlama-uzmani':[1.75, 17.4, -2.75], 'vardiya-sefi':[-2.6, 17.9, 2.55], arastirmaci:[2.65, 17.8, -2.55], 'metin-yazari':[-1.65, 18.6, 2.8], 'site-ustasi':[1.7, 18.55, -2.85],
    'video-ustasi':[2.75, 19, -2.6], takipci:[-2.75, 19.1, 2.6], 'vitrin-ustasi':[1.6, 19.7, -2.9], 'e-kitap-yazari':[-1.6, 19.75, 2.85], grafiker:[2.7, 20.15, -2.7]};
  const eski = {}, sapma = Object.fromEntries(Object.keys(YER).map((id, i) => [id, (i*.618) % 1])); let sonT = -1e9;
  const yerel = (k, x, z) => [x, z + (k.v.kok.parent === ustKat ? KAYMA : 0)];
  Object.entries(kisiler).forEach(([id, k]) => { const p = k.v.kok.position; eski[id] = {p:p.clone(), ry:k.v.kok.rotation.y, yer:k.yer, poz:k.poz, hedefPoz:k.hedefPoz, hedefYon:k.hedefYon, yol:k.yol, gezHedef:k.gezHedef}; k.lansman = true; k.yol = []; k.gezHedef = null; k.yer = 'lansman'; k.poz = k.hedefPoz = 'ayakta'; k.otur = 0; k.ilkPoz = true; k.lansPoz = (q, t, T, kolKoy, nab) => durus(id, k, q, t, T, kolKoy, nab); });
  const TES = SZ.k23.bas + .8;   // kurucu teşekküre bu anda karşılık verir
  const cift = T => T >= SURE.kararma + .5 && T < SURE.kapanis;   // kurdele: kurucu ve Umay yan yana, makasın iki yanında
  const yerOku = (id, T) => !cift(T) ? YER[id] : id === 'umay' ? [kurucu ? .55 : 0, 15.4, kurucu && T < SURE.kurdele + 4 ? -.22 : 0] : id === 'kurucu' ? [-.3, 15.4, T < SURE.kurdele + 4 ? .22 : 0] : YER[id];
  function konukGuncelle(T){
    if (T >= PARTI.bas){ sonT = -1e9; return parti.konuklar(T); } parti.sifirla();
    const atla = Math.abs(T - sonT) > 1.5; Object.entries(kisiler).forEach(([id, k]) => { const y = yerOku(id, T); if (!y) return; const [x, z] = yerel(k, y[0], y[1]), p = k.v.kok.position, ay = y[1] < 16.1 ? SY + .012 : ZEMIN + .005;
      if (atla){ k.yol = []; k.sap = [0, 0]; p.set(x, ay, z); k.v.kok.rotation.y = y[2]; k.hedefYon = y[2]; k.poz = 'ayakta'; k.hizi = 0; }
      else if (!k.yol.length && Math.hypot(p.x - x, p.z - z) > .3){ k.yol = [[x, z, ay]]; k.poz = 'yuruyor'; k.hedefPoz = 'ayakta'; k.hedefYon = y[2]; }
      if (!k.yol.length) k.hedefYon = y[2]; }); sonT = T; }
  // duruşlar: dinler, alkışlar, sevinir, gökyüzüne bakar
  function durus(id, k, p, t, T0_, kolKoy, nab){
    if (simdiT >= PARTI.bas) return parti.durus(id, k, p, t, simdiT, kolKoy, nab);
    const T = simdiT, f = sapma[id], sahnede = YER[id][1] < 16.1; k.esya = null; k.yudum = 0; k.konusan = k.dinleyen = false; k.bakHedef = null; p.by = 0; p.bx = -.02;
    const alkis = (h = 1) => alkisla(p, sahnede ? .1 : f, t + f*5, kolKoy, h), sevin = () => sevinc(p, sahnede ? .05 : f, t, kolKoy);   // sahnedekilerin elleri yüzlerini kapatmaz
    if (T >= SURE.fisek && T < SURE.kapanis){ // gökyüzünü izlerler; konuklar binaya, yani gösteriye dönüktür
      const an = Math.floor(T/6 + f*3), z = (Math.sin(an*37.7 + f*91)*.5 + .5); p.bx = sahnede ? -.1 : -.42 + Math.sin(t*.5 + f*8)*.05; p.by = Math.sin(t*.31 + f*7)*.25; if (z < .24) sevin(); else if (z < .5) alkis(.8); else if (z < .66) kolKoy(p, 1, -2.05, -.05, .2, -.18); if (z < .24) p.bx = -.3; return true; }
    if (id === 'kurucu' && T >= SURE.kararma + 1 && T < SURE.fisek){ if (T < SURE.kurdele + 4){ kolKoy(p, 0, -.1, .3, .16, -.35); kolKoy(p, 1, -.72, .5, .04, -.72); p.bx = T < SURE.kurdele - 3 ? .02 : .14; p.by = T < SURE.kurdele - 3 ? Math.sin(t*.5)*.3 : .12; } else if (T < SURE.kurdele + 12) sevin(); else alkis(); return true; }
    if (id === 'kurucu' && T >= TES && T < TES + 9){ const g = yum(ara(T, TES, TES + 1))*(1 - yum(ara(T, TES + 8, TES + 9))); kolKoy(p, 1, -.2, .5, .14, -.6); kolKoy(p, 0, -.05, .3, .14, -.3); p.bx = .22*Math.sin(Math.min(1, Math.max(0, (T - TES - 1.3)/1.7))*Math.PI); p.by = .3*g; return true; }   // teşekküre elini göğsüne koyup başıyla karşılık verir
    if (id === 'umay'){
      if (T >= SURE.konusma && T < SURE.kararma){ const q = t*1.1, c1 = .55 + .45*Math.sin(t*.9), g = nab(q, 2), g2 = nab(q*.9, 7); kolKoy(p, 1, -.55 - c1*.25 + g*.2, .1 - g*.35, .16, -1.25 - g*.3); kolKoy(p, 0, -.5 - c1*.2 - g2*.18, .1 + g2*.3, .16, -1.2 + g2*.3); p.by = Math.sin(t*.42)*.4; p.bx = nab(t*1.6, 5)*.05; if (T >= SZ.k24.bas - .5 && T < SZ.k25.bas) p.by *= .15; if (T >= SZ.k20.bas && T < SZ.k23.son) p.by = -.45 + Math.sin(t*.6)*.12; if (T >= GELDIM - .3 && T < SZ.k06.son + 3){ const g = yum(ara(T, GELDIM - .3, GELDIM + .3))*(1 - yum(ara(T, SZ.k06.son + 2, SZ.k06.son + 3))); [0, 1].forEach(i => kolKoy(p, i, -.6 - 1.75*g, .1, .16 + .3*g, -1.1 + .75*g)); p.bx = -.12*g; } return true; }
      if (T >= SURE.kararma + 1 && T < SURE.kurdele + 4){ kolKoy(p, 0, -.72, .5, .04, -.72); kolKoy(p, 1, -.72, .5, .04, -.72); p.bx = .18; return true; }
      if (T >= SURE.kurdele + 4 && T < SURE.fisek){ sevin(); return true; }
    }
    if (T >= SURE.kurdele && T < SURE.fisek){ if (T < SURE.kurdele + 14 && f > .4) sevin(); else alkis(); return true; }
    if (alkisVar(T)){ if (!sahnede && Math.sin(t*.7 + f*40) > .55) sevin(); else alkis(); return true; }
    if (T >= SURE.konusma && T < SURE.kararma && !sahnede){ elDur(p, k, f, t, kolKoy); p.bx = Math.max(0, Math.sin(t*.8 + f*6))*Math.sin(t*6)*.04; p.by = Math.sin(t*.3 + f*5)*.12; return true; }
    if (T < SURE.konusma && Math.sin(t*.5 + f*23) > .5){ sevin(); return true; }
    if (sahnede || T < SURE.konusma){ if (id === 'umay'){ kolKoy(p, 0, -.2, .72, .15, -1.05); kolKoy(p, 1, -.16, .76, .15, -.98); } else elDur(p, k, f, t, kolKoy); p.by = Math.sin(t*.35 + f*6)*.3; return true; }
    return T >= SURE.kararma && T < SURE.kurdele;
  }

  // ---------- Işık: gece loş, sahne aydınlık; havai fişek bütün ofisi hafifçe boyar ----------
  const _hr = new THREE.Color();
  function isikGuncelle(T){
    const o = c.isik(); if (!o) return; const los = T >= 0 ? .8*yum(ara(T, 9.5, 12.5))*(1 - yum(ara(T, GELDIM, GELDIM + .9))) : 0, kara = los + yum(ara(T, SURE.kararma, SURE.kararma + 2.5))*(1 - yum(ara(T, SURE.kurdele - .1, SURE.kurdele + 1.4))), fis = yum(ara(T, SURE.fisek - 6, SURE.fisek))*(1 - yum(ara(T, SURE.kapanis - 3, SURE.kapanis + 4))), k = 1 - .7*kara - .34*fis, f = SAKIN ? 0 : parlama*.34;
    hemi.intensity = o.hI*k*.92 + f; hemi.color.copy(_hr.copy(o.hR).lerp(parRenk, Math.min(.65, f*1.6))); gunes.intensity = o.gI*k; sahne.environmentIntensity = o.env*(1 - .45*kara - .2*fis);
    ledU.guc.value = 1 - .92*kara; const ip = (1 - .85*kara)*(1 - .25*fis); ampulCekirdek.material.opacity = ip; ampulHale.material.opacity = ip*.62; isM.color.setScalar(1 - .75*kara); yika.material.uniforms.guc.value = .34*(1 - kara)*(1 - .4*fis);
    const son = T >= SURE.kurdele && T < SURE.fisek, once = T < 0 ? .5 : 1; huzme.material.uniforms.guc.value = (.2 + .3*kara + (son ? .16 : danslaMi(T) || halayMi(T) ? .08 : 0))*once*(1 - .7*fis); ekranHale.material.opacity = .2 + (T >= SURE.sayim && T < SURE.kurdele ? .12 : 0) - .12*fis;
    const ts = SAKIN ? 0 : T; HK.forEach((h, i) => { let yat = .42 + .24*Math.sin(ts*.45 + h.k*1.3), on = .22 + .2*Math.sin(ts*.33 + h.k*2.1 + h.s); if (kara > 0){ yat = kar(yat, -.13 - h.k*.05, kara); on = kar(on, -.12, kara); } if (son || danslaMi(T) || halayMi(T)){ yat = .5 + .42*Math.sin(ts*(son ? 1.5 : .8) + h.k*1.1); } _o.position.copy(h.p); _o.rotation.set(-on, 0, -h.s*yat); _o.scale.setScalar(1); _o.updateMatrix(); huzme.setMatrixAt(i, _o.matrix); }); huzme.instanceMatrix.needsUpdate = true;
    const u = kisiler.umay.v.kok, sp = T >= 9 && T < SURE.fisek ? yum(ara(T, 9, 12))*(1 - yum(ara(T, SURE.fisek - 6, SURE.fisek))) : 0; spot.visible = leke.visible = sp > .01; if (sp > .01){ const x = u.position.x, z = u.position.z - (u.parent === ustKat ? KAYMA : 0), a = V(x*.4, PY - .3, PZ + 1.1), b = V(x, SY, z), d = b.clone().sub(a), L = d.length(); _o.position.copy(a); _o.quaternion.setFromUnitVectors(V(0, -1, 0), d.normalize()); _o.scale.set(1, L, 1); _o.updateMatrix(); spot.setMatrixAt(0, _o.matrix); spot.instanceMatrix.needsUpdate = true; spot.material.uniforms.guc.value = .3*sp; leke.position.set(x, SY + .03, z); leke.material.opacity = .42*sp; }
  }
  const _uz = V(), _gog = V(); function kurdeleGuncelle(T){
    const kp = yum(ara(T, SURE.kurdele + 1, SURE.kurdele + 4)); c.anaKapi.forEach((g, i) => { g.position.x = (i ? 1 : -1)*1.12*kp; });
    c.gokLos.value = .24;
    const k = ara(T, SURE.kurdele, SURE.kurdele + 1.25), dus = k*k; kurdeleU.k.value = dus; fiyonk.position.set(.0, RY - .04 - ara(T, SURE.kurdele, SURE.kurdele + .7)**2*.95, RZ + .05 + k*.25); fiyonk.rotation.z = k*.7; fiyonk.rotation.x = -k*.9;
    makas.visible = T > SURE.kararma + 1 && T < SURE.kurdele + 3.5; const ac = T < SURE.kurdele - .35 ? .34 : .34*(1 - ara(T, SURE.kurdele - .35, SURE.kurdele)); makas.position.set(.13, RY + .03, RZ - .28); const tut = yum(ara(T, SURE.kararma + 1, SURE.kararma + 2.4))*(1 - yum(ara(T, SURE.kurdele + 1.2, SURE.kurdele + 2.4)));
    if (kurucu && tut > 0) [['kurucu', 1, -.075], ['umay', 0, .075]].forEach(([id, i, dx]) => { const v = kisiler[id].v, z = v.kok.parent === ustKat ? KAYMA : 0; uzan(THREE, v, i, _uz.set(.13 + dx, RY - .0, RZ - .5 + z*0), tut); }); kol[0].rotation.z = ac; kol[1].rotation.z = -ac;
    const kb = KONFETI.find(k => T >= k && T < k + 32), p = kb === undefined ? -1 : T - kb + .001; kofU.bas.value = p; kof.visible = p > 0;
    const pen = (a, b) => ara(T, a, a + .5)*(1 - ara(T, b - .7, b)), c1 = SAKIN ? 0 : Math.max(pen(GELDIM, GELDIM + 5), pen(SURE.kurdele, SURE.kurdele + 12), pen(SURE.fisek + 1, SURE.fisek + 7), pen(SURE.kapanis - 9, SURE.kapanis + 2)); cesU.guc.value = c1; cesme.visible = c1 > .01;
  }

  // ---------- Kamera yönetmeni; ekranı tutan ziyaretçi serbest gezer ----------
  const el = {a:V(), b:V(), t:V(), t2:V()}, kamEski = {p:kamera.position.clone(), t:kontrol.target.clone(), max:kontrol.maxPolarAngle, min:kontrol.minDistance}; let serbest = false;
  kontrol.maxPolarAngle = Math.PI*.64; kontrol.minDistance = 1;
  // meydan taşı dar açıda halı ve pistin önüne geçmesin diye gösteride derinlik payı küçülür
  sahne.children.forEach(m => { const q = m.material; if (!q?.polygonOffset || q.transparent || q.polygonOffsetFactor > -2 || q.polygonOffsetFactor < -3 || (m.position.length() > 1 && (Math.abs(m.position.x) > 9 || m.position.z < 12 || m.position.z > 26))) return; const f = q.polygonOffsetFactor; q.polygonOffsetFactor = -.2; temizle.push(() => { q.polygonOffsetFactor = f; }); });
  const tut = () => { if (!serbest){ serbest = true; arayuz(); } }; kontrol.addEventListener('start', tut); temizle.push(() => kontrol.removeEventListener('start', tut));
  function kameraGuncelle(T){
    const dik = kamera.aspect < 1; let fovS = 0; if (kamera.view?.enabled) kamera.clearViewOffset(); if (serbest) return;
    let q, u; if (T >= 0 && T < SURE.son){ q = CEKIM.find(k => T < k[1]); u = ara(T, q[0], q[1]); if (q[6]) fovS = q[6]; q = q.slice(2); } else if (T >= PARTI.bas + 6){ const k = parti.cekim(T); q = k.q; u = k.u; if (k.fov) fovS = k.fov; } else { const top = BEKLEME.reduce((a, b) => a + b[0], 0); let x = ((T % top) + top) % top; q = BEKLEME.find(k => x < k[0] || (x -= k[0], false)); u = x/q[0]; q = q.slice(1); }
    u = SAKIN ? .5 : u*.55 + yum(u)*.45; el.a.set(...q[0]).lerp(el.b.set(...q[1]), u); el.t.set(...q[2]).lerp(el.t2.set(...q[3]), u);
    if (dik){ const uz = el.a.distanceTo(el.t), k = el.t.y > 8 ? 1.12 : uz < 7 ? 1.02 : uz < 14 ? 1.22 : 1.3; if (el.a.z > 17){ el.a.sub(el.t).multiplyScalar(k).add(el.t); el.a.y = Math.max(.5, el.a.y); } }
    const fov = dik ? (fovS ? 60 : 62) : (fovS || 38) + (kamera.aspect < 1.5 ? 5 : 0); if (Math.abs(kamera.fov - fov) > .01){ kamera.fov = fov; kamera.updateProjectionMatrix(); }
    kamera.position.copy(el.a); kontrol.target.copy(el.t);
  }

  // ---------- Ses: dosyasız, düğmeyle açılır; notalar da T'ye bağlıdır ----------
  let ses = null; function sesKur(){ const x = c.sesBag(); if (!x) return null; const ana = x.createGain(), sik = x.createDynamicsCompressor(); sik.threshold.value = -9; sik.knee.value = 6; sik.ratio.value = 8; sik.attack.value = .004; sik.release.value = .22; const cik = x.createGain(), kis = x.createGain(); ana.gain.value = .9; cik.gain.value = 0; ana.connect(kis).connect(cik).connect(sik); const cikis = x.createGain(); cikis.gain.value = .74; sik.connect(cikis).connect(x.destination); const n = x.sampleRate*2, gur = x.createBuffer(1, n, x.sampleRate), d = gur.getChannelData(0), q = tohum(3); for (let i = 0; i < n; i++) d[i] = q()*2 - 1; const s = {x, ana, cik, kis, soz:null, gur, adim:null, mermi:new Set(), an:new Set(), kayit:{}};
    // kendi ürettiğimiz dört kısa ses, Umay'ın sözleri ve iki alkış kaydı (Freesound CC0: 232580, 371520, 430046); yalnız ses açılınca iner, gelmezse müzik kodla çalmaya devam eder
    ['sinema-darbesi-derin', 'yukselen-gerilim', 'buyu-pariltisi', 'gecis-hisirtisi-uzun', 'alkis', 'cosku', 'gulme1', 'gulme2', 'gulme3', 'halay', 'dans', 'nese', ...SOZ.map(k => 'umay-' + k[1])].forEach(a => fetch(new URL(`./ses/${a}.mp3`, import.meta.url)).then(y => y.ok ? y.arrayBuffer() : Promise.reject()).then(b => x.decodeAudioData(b)).then(b => { s.kayit[a] = b; }).catch(() => {})); return s; }
  const cal = (s, ad, t, guc) => { const k = s.kayit[ad]; if (!k) return; const b = s.x.createBufferSource(), g = s.x.createGain(); b.buffer = k; g.gain.value = guc; b.connect(g).connect(s.ana); b.start(Math.max(t, s.x.currentTime)); };
  // Umay konuşurken müzik kısılır; geç katılan ya da bölüm atlayan, cümleyi kaldığı yerden duyar
  function sozGuncelle(s, T){
    const k = SOZ.findLast(q => T >= q[0]), b = k && s.kayit['umay-' + k[1]], yer = k ? T - k[0] : 0, suruyor = !!b && yer < b.duration - .05, simdi = s.x.currentTime;
    if (s.soz && (!suruyor || s.soz.ad !== k[1] || Math.abs(simdi - s.soz.bas - yer) > .4)){ try { s.soz.b.stop(); } catch {} s.soz = null; }
    if (suruyor && !s.soz){ const d = s.x.createBufferSource(), g = s.x.createGain(); d.buffer = b; g.gain.value = 1.15; d.connect(g).connect(s.cik); d.start(simdi, yer); s.soz = {ad:k[1], bas:simdi - yer, b:d}; }
    const kisik = suruyor ? .3 : 1; if (s.kisik !== kisik){ s.kisik = kisik; s.kis.gain.setTargetAtTime(kisik, simdi, kisik < 1 ? .08 : .35); } }
  // Alkış: geç katılan ortasından duyar; Umay konuşmaya başlayınca kısılıp arkada kalır
  function alkisGuncelle(s, T){
    const no = ALKIS.findLastIndex(q => T >= q[0]), q = ALKIS[no], b = q && s.kayit[q[3]], yer = q ? T - q[0] : 0, sure = b ? Math.min(q[1], b.duration - .05) : 0, simdi = s.x.currentTime;
    if (s.alkis && (yer >= sure || s.alkis.no !== no || Math.abs(simdi - s.alkis.bas - yer) > .4)){ try { s.alkis.b.stop(); } catch {} s.alkis = null; }
    if (yer >= sure) return;
    if (!s.alkis){ const d = s.x.createBufferSource(), g = s.x.createGain(); d.buffer = b; g.gain.value = 0; d.connect(g).connect(s.cik); d.start(simdi, yer); s.alkis = {no, bas:simdi - yer, b:d, g}; }
    s.alkis.g.gain.setTargetAtTime(q[2]*(s.soz ? (q[3][0] === 'g' ? .5 : .28) : 1)*Math.min(1, (sure - yer)/1.8), simdi, .15); }
  // Döngüler: halay ezgisi ve kalabalığın neşesi. Saatle birlikte yürür, geç katılan da aynı yerden duyar
  function dongu(s, ad, bas, uz, guc, T){ const b = s.kayit[ad], d = s.dongu ??= {}, simdi = s.x.currentTime; let k = d[ad]; if (!b) return false; const yer = (((T - bas) % uz) + uz) % uz;
    if (k){ let f = Math.abs(((simdi - k.bas) % uz + uz) % uz - yer); f = Math.min(f, uz - f); if (guc <= .001 && k.g.gain.value < .004 || f > .12 && ad !== 'nese' || f > 2){ try { k.b.stop(); } catch {} k = d[ad] = null; } }
    if (guc <= .001 && !k) return true; if (!k){ const c = s.x.createBufferSource(), g = s.x.createGain(); c.buffer = b; c.loop = true; c.loopStart = 0; c.loopEnd = Math.min(uz, b.duration); g.gain.value = 0; c.connect(g).connect(s.cik); c.start(simdi, yer); k = d[ad] = {b:c, g, bas:simdi - yer}; }
    k.g.gain.setTargetAtTime(guc, simdi, .35); return true; }
  const neseGucu = T => T < -120 ? 0 : T < SURE.konusma ? .5 : T < SURE.kararma ? .1 : T < SURE.sayim ? .22 : T < SURE.kurdele ? .4 : T < SURE.fisek ? .75 : T < SURE.kapanis ? .5 : T < PARTI.kes + 3 ? .35 : T < PARTI.isinma ? .75 : T >= PARTI.eglence && T < PARTI.sakin ? .85 : halayMi(T) ? .62 : danslaMi(T) ? .5 : T < PARTI.sakin ? .4 : .2;
  const nota = (s, f, t, sure, guc, tip = 'triangle', kes = 2400) => { const {x, ana} = s, o = x.createOscillator(), g = x.createGain(), y = x.createBiquadFilter(); o.type = tip; o.frequency.value = f; y.type = 'lowpass'; y.frequency.value = kes; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(guc, t + Math.min(.03, sure*.3)); g.gain.exponentialRampToValueAtTime(.0008, t + sure); o.connect(y).connect(g).connect(ana); o.start(t); o.stop(t + sure + .05); };
  const hisirti = (s, t, sure, guc, tip, f1, f2, q = .7) => { const {x, ana, gur} = s, b = x.createBufferSource(), g = x.createGain(), y = x.createBiquadFilter(); b.buffer = gur; b.loop = true; y.type = tip; y.Q.value = q; y.frequency.setValueAtTime(f1, t); y.frequency.exponentialRampToValueAtTime(f2, t + sure); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(guc, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + sure); b.connect(y).connect(g).connect(ana); b.start(t, (t*7.3) % 1.5); b.stop(t + sure + .05); };
  const patla = (s, t, guc, tur) => { hisirti(s, t, 1.5, .85*guc, 'lowpass', 520, 55); nota(s, 62, t, .7, .5*guc, 'sine', 200); if (tur === 5 || tur === 2) for (let i = 0; i < 9; i++) hisirti(s, t + .5 + i*.13 + (i*7 % 5)*.02, .05, .12*guc, 'highpass', 3200, 5200); };
  const AKOR = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]], ADIM = .3;
  // Ses kendi saatiyle yürür: görüntü takılsa da söz, müzik ve alkış baştan başlamaz. Gösteriyle fark ancak kalıcıysa ya da bölüm atlanınca düzeltilir
  function sesGuncelle(){
    if (!ses || ses.x.state !== 'running' || document.hidden) return; const an = ses.x.currentTime, gs = sabitT ?? katla(hamT()), sap = ses.esle === undefined ? 9 : Math.abs(an - gs - ses.esle); ses.sapSay = sap > .3 ? (ses.sapSay || 0) + 1 : 0; if (sap > 1.5 || ses.sapSay > 25){ ses.esle = an - gs; ses.sapSay = 0; } const T = an - ses.esle; sozGuncelle(ses, T); alkisGuncelle(ses, T); dongu(ses, 'nese', 0, 44, neseGucu(T)*(ses.soz ? .3 : 1), T); ses.dansVar = dongu(ses, 'dans', PARTI.dansMuzik, PARTI.halay - PARTI.dansMuzik + 4, T >= PARTI.dansMuzik && T < PARTI.halay ? 1.05*(ses.soz ? .4 : 1) : 0, T); ses.halayVar = dongu(ses, 'halay', PARTI.halay, 60, halayMi(T) ? .62*(ses.soz ? .45 : 1) : 0, T); if (T >= PARTI.bas){ ses.adim = null; const u0 = ses.x.currentTime - T, bir = (ad, an, f) => { if (T >= an - 1.2 && T < an && !ses.an.has(ad)){ ses.an.add(ad); f(u0 + an); } else if (T < an - 2) ses.an.delete(ad); }; bir('pk', PARTI.kes + 3.4, t => { cal(ses, 'sinema-darbesi-derin', t, .7); patla(ses, t, .7, 0); }); bir('fn', PARTI.eglence, t => cal(ses, 'sinema-darbesi-derin', t, .9)); FINAL.forEach((q, i) => bir('f' + i, q[0], t => patla(ses, t + .16, .42, q[1]))); return partiMuzik(ses, T, {nota, hisirti}); } const s = ses, t0 = s.x.currentTime - T, son = Math.floor((T + 1.2)/ADIM); if (s.adim === null || Math.abs(son - s.adim) > 12){ s.adim = son - 1; s.mermi.clear(); s.an.clear(); LISTE.forEach((q, i) => { if (q[0] < T - .1) s.mermi.add(i); }); }
    while (s.adim < son){ const i = ++s.adim, t = t0 + i*ADIM, TT = i*ADIM; if (t < s.x.currentTime) continue; const olcu = Math.floor(i/8), b = ((i % 8) + 8) % 8, ak = AKOR[((olcu % 4) + 4) % 4], kara = TT >= SURE.kararma && TT < SURE.kurdele, cosku = TT >= SURE.kurdele && TT < SURE.fisek, fis = TT >= SURE.fisek && TT < SURE.kapanis, soz = TT >= SURE.konusma && TT < SURE.kararma, g = soz ? (TT >= SZ.k23.son && TT < SZ.k24.bas - .8 ? 1 : TT < GELDIM ? .2 : .35) : kara ? 0 : cosku || fis ? 1 : .7;
      if (b === 0 && !kara) ak.forEach(f => nota(s, f/2, t, 2.7, .085*g + .02, 'sawtooth', cosku || fis ? 900 : 520)); if (!soz && !kara) nota(s, ak[[0, 1, 2, 1, 0, 2, 1, 2][b]]*2, t, .7, .05*g, 'triangle'); if (cosku || fis){ if (b % 2 === 0){ nota(s, 52, t, .22, .34*(fis ? .6 : 1), 'sine', 180); } if (b % 4 === 2) hisirti(s, t, .12, .1, 'bandpass', 1900, 1500); nota(s, ak[b % 3]*4, t, .35, .022, 'square', 2600); }
      if (kara && TT < SURE.sayim){ if (b % 4 === 0) nota(s, 55 + (TT - SURE.kararma)*.6, t, 1.4, .12 + (TT - SURE.kararma)*.004, 'sawtooth', 220); } }
    const bir = (ad, an, f) => { if (T >= an - 1.2 && T < an && !s.an.has(ad)){ s.an.add(ad); f(t0 + an); } }; for (let i = 0; i < 10; i++) bir('s' + i, SURE.sayim + i, t => nota(s, i === 9 ? 1175 : 784, t, .28, .16, 'sine', 4000)); bir('ac', SURE.kurdele, t => { cal(s, 'sinema-darbesi-derin', t, .8); patla(s, t, .8, 0); [523, 659, 784, 1046].forEach((f, i) => nota(s, f, t + i*.09, 1.8, .12, 'triangle', 4200)); }); bir('gr', SURE.kurdele - 5, t => cal(s, 'yukselen-gerilim', t, .5)); bir('gl', GELDIM, t => cal(s, 'sinema-darbesi-derin', t, .55)); bir('gc', SURE.kararma, t => cal(s, 'gecis-hisirtisi-uzun', t, .6)); bir('dr', SURE.fisek, t => cal(s, 'sinema-darbesi-derin', t, .9)); bir('pr', SURE.fisek + 27, t => cal(s, 'buyu-pariltisi', t, .5));
    LISTE.forEach((q, i) => { if (!s.mermi.has(i) && T > q[0] - YUKSELIS && T < q[0]){ s.mermi.add(i); const t = t0 + q[0]; if (i % 2 === 0) hisirti(s, Math.max(s.x.currentTime, t - 1.1), 1, .03, 'bandpass', 900, 2600, 8); patla(s, t + .16, .5*q[6], q[1]); } });
  }

  // ---------- Arayüz ----------
  const st = document.createElement('style'); st.textContent = `
    body.lansmanda .serit,body.lansmanda .panel,body.lansmanda .kamera,body.lansmanda .gezdir,body.lansmanda .kat,body.lansmanda .altbilgi,body.lansmanda .acik-satir,body.lansmanda .ipucu,body.lansmanda #etiketler,body.lansmanda #koza-sohbet,body.lansmanda .ust,body.lansmanda .kart,body.lansmanda .gezi{display:none!important}
    .lans{position:fixed;inset:0;z-index:20;pointer-events:none;color:#F7F1E8;font-family:Inter,Arial,sans-serif}
    .lans .bas{position:absolute;top:calc(12px + env(safe-area-inset-top));left:14px;right:14px;display:flex;align-items:center;gap:10px}
    .lans .rozet{display:flex;align-items:center;gap:8px;min-height:36px;padding:0 13px;border-radius:18px;background:rgba(13,22,48,.78);font-weight:700;font-size:.9rem;white-space:nowrap}
    .lans .rozet i{width:9px;height:9px;border-radius:50%;background:#FF6B35}.lans .rozet.prova i{background:#E8B04A}
    .lans .bos{flex:1}
    .lans button{pointer-events:auto;min-height:44px;padding:0 16px;border:0;border-radius:22px;background:rgba(13,22,48,.82);color:#F7F1E8;font:600 .95rem Inter,Arial,sans-serif;cursor:pointer}
    .lans button:focus-visible{outline:3px solid #FFB37E;outline-offset:2px}.lans button.ana{background:#FF6B35;color:#14203A;font-weight:700}
    .lans [hidden]{display:none!important}
    .lans .alt{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:14px;padding:0 16px}
    .lans .soz{max-width:720px;padding:12px 20px;border-radius:14px;background:rgba(13,22,48,.84);font-size:clamp(1.05rem,2.1vw,1.35rem);line-height:1.45;text-align:center;text-wrap:balance}
    .lans .dug{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
    .lans .bol{gap:7px;position:relative}.lans .bol button{min-height:44px;padding:0 13px;font-size:.88rem}.lans .bol button[aria-pressed=true]{background:#F7F1E8;color:#14203A}
    @media(max-width:600px){.lans .bol{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;max-width:100%;pointer-events:auto;scrollbar-width:none}.lans .bol button{flex:none}}
    .lans .sesac{position:absolute;top:calc(70px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;padding:0;background:none;border-radius:16px}
    .lans .sesac span{display:flex;align-items:center;min-height:56px;padding:0 28px;border-radius:28px;background:#FF6B35;color:#14203A;font-size:1.25rem;font-weight:800;white-space:nowrap;box-shadow:0 0 0 6px rgba(255,107,53,.28),0 12px 30px rgba(0,0,0,.4)}
    .lans .sesac i{font-size:2.6rem;line-height:1;font-style:normal;animation:lansParmak .9s ease-in-out infinite alternate}@keyframes lansParmak{to{transform:translateY(12px)}}
    @media(prefers-reduced-motion:reduce){.lans .sesac i{animation:none}}
    .lans .adr{padding:10px 20px;border-radius:24px;background:#F7F1E8;color:#14203A;font-weight:800;font-size:clamp(.98rem,2.2vw,1.4rem);text-align:center}
    .lans-perde{position:fixed;inset:0;z-index:19;background:#060A14;opacity:0;pointer-events:none;transition:opacity .45s}.lans-perde.kapali{opacity:1}
    @media(max-width:480px){.lans .rozet{font-size:.82rem;padding:0 11px}.lans button{padding:0 13px;font-size:.9rem}}`; document.head.append(st);
  const kap = document.createElement('section'); kap.className = 'lans'; kap.setAttribute('aria-label', 'Canlı açılış'); kap.innerHTML = `<div class="bas"><span class="rozet"><i></i><span></span></span><span class="bos"></span><button type="button" class="ses" aria-pressed="false">Sesi aç</button><button type="button" class="cik" hidden>Ofise gir</button></div><button type="button" class="sesac" hidden><span>🔊 Sesi aç</span><i aria-hidden="true">👆</i></button><div class="alt"><div class="adr" hidden></div><div class="soz" aria-live="polite" hidden></div><div class="dug bol" hidden></div><div class="dug"><button type="button" class="yon" hidden>Kameraya dön</button><button type="button" class="tek" hidden>Baştan izle</button><button type="button" class="ana tkl" hidden>Teklif iste</button></div></div>`; document.body.append(kap);
  const $ = q => kap.querySelector(q), yz = (e, y) => { if (e.textContent !== y) e.textContent = y; }; let simdiT = c.zaman(), tekrar = null, bolNo = -2;
  function arayuz(){ $('.yon').hidden = !serbest; }
  $('.yon').onclick = () => { serbest = false; arayuz(); }; $('.cik').onclick = () => kapat(); $('.tkl').onclick = () => { kapat(); c.teklif(); }; $('.tek').onclick = () => { git(-6); };
  const git = T => { tekrar = performance.now()/1000 - T; serbest = false; arayuz(); ekranIz = ''; }, BOLUM = [[-6, 'Baştan'], [SURE.konusma - 1, 'Konuşma'], [SURE.sayim + 4, 'Kurdele ve konfeti'], [SURE.fisek - 1, 'Havai fişek'], [PARTI.kes - 6, 'Pasta'], [PARTI.isinma, 'Parti'], [PARTI.dans, 'Dans'], [PARTI.halay, 'Halay'], [PARTI.halay + 76, 'Kapanış']];
  // Gösteri boyunca yalnız ses düğmesi görünür: ofise giriş, bölümler, baştan izleme ve teklif kapalıdır (açmak için true)
  const DUGMELER = false;
  BOLUM.forEach(([s, ad]) => { const d = document.createElement('button'); d.type = 'button'; d.textContent = ad; d.onclick = () => git(s); $('.bol').append(d); });
  // Ses kendiliğinden açılır. Tarayıcı izin vermezse üstte parmakla gösterilen düğme çıkar; ekrana ilk dokunuş da sesi açar
  const sesDurum = ac => { ses ??= sesKur(); if (!ses) return; if (ac && ses.x.state !== 'running') ses.x.resume(); ses.cik.gain.setTargetAtTime(ac ? 1 : 0, ses.x.currentTime, .1); $('.ses').setAttribute('aria-pressed', ac); yz($('.ses'), ac ? 'Sesi kapat' : 'Sesi aç'); $('.sesac').hidden = ac; };
  const JEST = ['click', 'touchend', 'keydown'], jestBitir = () => JEST.forEach(o => removeEventListener(o, ilkJest, true)), sesliMi = () => $('.ses').getAttribute('aria-pressed') === 'true';
  function ilkJest(e){ if (!acik || e.target.closest?.('.ses,.cik')) return; jestBitir(); if (!sesliMi()) sesDurum(true); }
  $('.ses').onclick = () => { jestBitir(); sesDurum(!sesliMi()); $('.sesac').hidden = true; };
  JEST.forEach(o => addEventListener(o, ilkJest, true)); $('.sesac').hidden = false;
  try { ses ??= sesKur(); if (ses){ const calisti = () => { if (acik && ses.x.state === 'running' && !sesliMi() && !$('.sesac').hidden){ jestBitir(); sesDurum(true); } }; ses.x.resume().then(calisti, () => {}); } } catch {}
  function yaziGuncelle(T){
    const k = T >= SURE.konusma && T < SURE.kararma ? SAHNE.filter(q => q[0] <= T && (T < q[0] + q[1] + 1.2)).at(-1) : null; const py = k ? k[3] : T >= PARTI.bas ? parti.yazi(T) : ''; $('.soz').hidden = !py; if (py) yz($('.soz'), py); const adr = k ? ADRES[k[2]] : T >= PARTI.isinma && T < PARTI.halay + 70 && T % 60 < 14 ? [0, '💬 Hikâyenizi TikTok yorumlarına yazın'] : null; $('.adr').hidden = !adr; if (adr) yz($('.adr'), adr[1]); const sn = Math.ceil(-T), bitti = T >= SURE.kapanis + 4;
    yz($('.rozet span'), T < 0 ? `Canlı açılış · ${Math.floor(sn/60)}:${String(sn % 60).padStart(2, '0')}` : 'Canlı açılış'); if (!DUGMELER) return; $('.tkl').hidden = !bitti; $('.tek').hidden = T < SURE.son || tekrar !== null || !!c.prova; $('.bol').hidden = !(tekrar !== null || c.prova); if (!$('.bol').hidden){ const no = BOLUM.findLastIndex(b => T >= b[0]); if (no !== bolNo){ bolNo = no; [...$('.bol').children].forEach((d, i) => d.setAttribute('aria-pressed', i === no)); const e = $('.bol').children[no]; if (e) $('.bol').scrollLeft = e.offsetLeft - $('.bol').clientWidth/2 + e.offsetWidth/2; } } }

  { const v = kisiler.umay.v, kare = v.kare, son = () => v.kapak.children.forEach(o => { o.visible = true; }); if (kare && v.kapak?.children.length > 1){ v.kare = (...a) => { kare(...a); const z = simdiT - SZ.k08.son + .25, kirp = z > 0 && z < .45; son(); if (kirp){ v.kapak.visible = true; v.kapak.children[0].visible = false; } }; temizle.push(() => { v.kare = kare; son(); }); } }   // "yapay zekâyım" derken tek gözünü kırpar
  const yuz = yuzKur(THREE, kisiler.umay.v); let halk = null;
  kalabalikKur(THREE, {G, MOBIL, SAKIN, tohum, ZEMIN, parilti, dolu:Object.values(YER), partiDolu:parti.dolu}).then(h => { if (acik) halk = h; }).catch(e => console.warn('Kalabalık gelmedi', e));
  // öğretmen, vale ve güvenlik görevlileri bu gece işlerinin başında değil: içerideki yerleri boşalır, kalabalığın ön sırasında dururlar
  const personelGoster = v => Object.values(c.personel || {}).forEach(p => { const k = p.v?.kok || p.kok; if (k) k.visible = v; if (p.kok) p.kok.visible = v; });
  const halkGuncelle = (T, dt) => { if (!halk) return; const dans = danslaMi(T), hal = halayMi(T), kurd = T >= SURE.kurdele && T < SURE.kurdele + 13, fis = T >= SURE.fisek && T < SURE.kapanis + 2, geri = T >= SURE.kurdele - 10 && T < SURE.kurdele, say = T < 0 && T > -60;
    halk.guncelle(T, dt, {alkis:alkisVar(T) ? 1 : hal ? .75 : 0, sevinc:kurd ? 1 : fis ? .62 : geri ? .55 : hal ? .6 : dans ? .4 : say ? .35 : T > PARTI.kes + 2.6 && T < PARTI.kes + 17 || T >= PARTI.eglence && T < PARTI.sakin ? .95 : alkisVar(T) ? .35 : T < SURE.konusma ? .2 : 0, dans:hal ? 1 : dans ? .9 : T >= PARTI.dansMuzik && T < PARTI.sakin ? .7 : T >= PARTI.bas ? .35 : T < SURE.konusma ? .3 : 0, vurus:T >= PARTI.bas ? vurus(T) : T*1.67, isiklar:T >= SURE.kararma && T < SURE.kurdele + 1 ? Math.min(1, (T - SURE.kararma)/2) : 0, partide:T >= PARTI.bas}, kamera); };
  const yuzGuncelle = (T, dt) => { const k = SOZ.findLast(q => T >= q[0]), [gul, kas, ic, goz] = k && T < k[0] + 9 && DUYGU[k[1]] || (k && T < k[0] + 9 ? [.4, .3, 0, .25] : [.8, .3, 0, .5]); yuz(k?.[1], k ? T - k[0] : 0, {gul, kas, ic, goz}, T, dt); };
  let acik = true, sabitT = null, sabitKam = null; Promise.resolve(document.fonts?.load('800 100px "Plus Jakarta Sans"', 'koza ajans')).catch(() => {}).then(() => { if (acik) logoKur(); }).catch(e => console.warn('Gökte logo kurulamadı', e)); document.body.classList.add('lansmanda'); sahne.add(G); G.updateMatrixWorld(true);
  const perde = document.createElement('div'); perde.className = 'lans-perde kapali'; document.body.append(perde); setTimeout(() => perde.classList.remove('kapali'), 350);
  function kapat(){
    if (!acik) return; acik = false; perde.classList.add('kapali'); setTimeout(() => {
      c.sahne.userData.lansman = false;
      personelGoster(true); kisiler.umay.v = umayEski; umayEski.kok.visible = true; Object.values(cizgi).forEach(v => v?.sil()); Object.entries(c.kisiler).forEach(([id, k]) => { const e = eski[id]; k.lansman = false; k.lansPoz = null; k.v.kok.position.copy(e.p); k.v.kok.rotation.y = e.ry; k.yer = e.yer; k.poz = e.poz; k.hedefPoz = e.hedefPoz; k.hedefYon = e.hedefYon; k.yol = e.yol; k.gezHedef = e.gezHedef; k.otur = undefined; k.sap = [0, 0]; if (k.lansmanSonra){ const y = k.lansmanSonra; k.lansmanSonra = null; c.yerDegistir(k, y); } });
      parti.kapat(); temizle.forEach(f => f()); c.anaKapi.forEach(g => { g.position.x = 0; }); c.gokLos.value = 1; kontrol.maxPolarAngle = kamEski.max; kontrol.minDistance = kamEski.min; kamera.position.copy(kamEski.p); kontrol.target.copy(kamEski.t); ses?.cik.gain.setTargetAtTime(0, ses.x.currentTime, .1); try { ses?.soz?.b.stop(); ses?.alkis?.b.stop(); } catch {}
      sahne.remove(G); G.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => { m.map?.dispose(); m.dispose(); }); }); kap.remove(); document.body.classList.remove('lansmanda'); c.bitti(); perde.classList.remove('kapali'); setTimeout(() => { perde.remove(); st.remove(); }, 600); }, 480); }

  function hamT(){ return tekrar !== null ? performance.now()/1000 - tekrar : c.zaman(); }
  return {G, kapat, get T(){ return simdiT; }, ses:() => ses, sabit:(t, kam) => { sabitT = t; sabitKam = kam; ekranIz = ''; }, kare(dt){
    if (!acik) return; const ham = sabitT !== null ? sabitT : hamT(), T = simdiT = katla(ham); T0.value = T; PX.value = renderer.domElement.height/(2*Math.tan(kamera.fov*Math.PI/360));
    if (ham > PARTI.son + 20){ if (tekrar !== null && c.zaman() < PARTI.son) tekrar = null; else return kapat(); }
    katGrup.toren.visible = T < PARTI.bas; katGrup.parti.visible = T >= PARTI.bas; parti.guncelle(T, dt);
    konukGuncelle(T); if (kurucu){ c.yuruGuncelle(kurucu, dt); c.pozUygula(kurucu, T, dt); const g = T > TES && T < TES + 9 ? yum(ara(T, TES, TES + 1.1))*(1 - yum(ara(T, TES + 7.8, TES + 9))) : 0; if (g > 0){ const v = kurucu.v; v.kok.updateMatrixWorld(true); uzan(THREE, v, 1, v.govde.localToWorld(_gog.set(16, 128, 92).multiplyScalar(v.px)), g); } } Object.values(cizgi).forEach(v => v?.kare(dt, kamera, T)); kisiler.umay.v.hepYakin = T > 8 && T < PARTI.isinma || T > PARTI.halay && T < PARTI.sakin ? 3 : 1; yuzGuncelle(T, dt); halkGuncelle(T, dt); if (halk) personelGoster(false); ekranCiz(T); fisekGuncelle(T, dt); logoGuncelle(T); kurdeleGuncelle(T); parti.pastaGuncelle(T); isikGuncelle(T); kameraGuncelle(T); if (sabitKam){ kamera.position.set(...sabitKam.slice(0, 3)); kontrol.target.set(...sabitKam.slice(3, 6)); kamera.fov = sabitKam[6] || 38; kamera.updateProjectionMatrix(); } yaziGuncelle(T); sesGuncelle(); }};
}
