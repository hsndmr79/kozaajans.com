// Açılış gecesinin kalabalığı: ofis karakterlerinin sade ağları altı duruşta pişirilir, bütün hareket ekran kartında olur.
// Ayrıca kadronun el ve sevinç biçimleri burada: aynı anda herkes aynı hareketi yapmaz.
import {cizgiKarakter} from './cizgi.js';
const yum = x => (x = Math.min(1, Math.max(0, x)), x*x*(3 - 2*x));

// ---------- Kadro: bekleyen eller, alkış ve sevinç biçimleri (f: kişiye özel 0-1 sayı) ----------
export function elDur(p, k, f, t, kolKoy){
  const sure = 9 + f*6, n = Math.floor(t/sure + f*7), r = Math.abs(Math.sin(n*12.9898 + f*78.233)*43758.5453) % 1, s = Math.sin(t*.8 + f*9);
  if (r < .2) return;                                                                                   // kollar yanda
  if (r < .36){ kolKoy(p, 0, .35, 1.05, .62, -1.35); p.bz = .05; }                                     // bir el belde
  else if (r < .5){ kolKoy(p, 0, .32, .5, .06, -.5); kolKoy(p, 1, .32, .5, .06, -.5); p.gx -= .03; }   // eller arkada
  else if (r < .66){ k.esya = 'kahve'; kolKoy(p, 1, -.36 + s*.04, .4, .1, -1.5); }                     // elinde bardak
  else if (r < .78){ kolKoy(p, 1, -.5, .62, .02, -2.12); kolKoy(p, 0, -.22, .8, .12, -1.5); p.bx += .05; }   // eli çenesinde
  else if (r < .9){ k.esya = 'telefon'; kolKoy(p, 1, -1.05, .3, .1, -1.15); kolKoy(p, 0, .02, .2, .1, -.25); }   // telefonla çeker
  else { kolKoy(p, 0, -.18, .75, .16, -1.5); kolKoy(p, 1, -.12, .8, .16, -1.38); }                     // eller önde
}
export function alkisla(p, f, t, kolKoy, hiz = 1){
  const s = Math.sin(t*(7.6 + f*4)*hiz + f*19)*.5 + .5, n = Math.floor(f*4.99);
  if (n === 0){ kolKoy(p, 0, -.82, .3 + s*.42, .06, -1.35); kolKoy(p, 1, -.82, .3 + s*.42, .06, -1.35); }                    // göğüste
  else if (n === 1){ kolKoy(p, 0, -1.2, .28 + s*.36, .06, -1.3); kolKoy(p, 1, -1.2, .28 + s*.36, .06, -1.3); p.bx -= .06; }   // yüz hizasında
  else if (n === 2){ kolKoy(p, 0, -.62, .62, .04, -1.25); kolKoy(p, 1, -.72, .28 + s*.5, .06, -1.42); p.bz = .06; }           // bir eliyle ötekine vurur
  else if (n === 3){ kolKoy(p, 0, -2.45, .1 + s*.3, .28 - s*.2, -.62); kolKoy(p, 1, -2.45, .1 + s*.3, .28 - s*.2, -.62); p.bx -= .1; }   // başının üstünde
  else { kolKoy(p, 0, -.7, .34 + s*.36, .12, -1.5); kolKoy(p, 1, -.95, .34 + s*.36, .02, -1.2); p.bz = -.07; }               // yana dönük
  p.gx += .02; p.gy += Math.sin(t*.6 + f*8)*.08; p.by += Math.sin(t*.5 + f*13)*.25;
}
export function sevin(p, f, t, kolKoy){
  const s = Math.sin(t*(4.2 + f*1.6) + f*17), n = Math.floor(((f*7.3) % 1)*4.99);
  if (n === 0){ kolKoy(p, 0, -2.55 + s*.22, .1, .34, -.45 + s*.2); kolKoy(p, 1, -2.6 - s*.2, .1, .34, -.42 - s*.2); }
  else if (n === 1){ kolKoy(p, 1, -2.35 - Math.max(0, s)*.4, .1, .16, -1.1 + Math.max(0, s)*.8); kolKoy(p, 0, -.35, .5, .12, -1.5); }   // yumruk havada
  else if (n === 2){ kolKoy(p, 0, -2.5, .05, .3 + s*.3, -.35 - s*.25); kolKoy(p, 1, .04, .2, .12, -.3); p.bz = -.08; }                     // el sallar
  else if (n === 3){ kolKoy(p, 0, -1.0, .72, .12, -2.05); kolKoy(p, 1, -1.0, .72, .12, -2.05); p.gx += .05; }                             // elleri ağzında bağırır
  else { alkisla(p, .7, t + f*3, kolKoy, 1.1); }
  p.bx = -.18; p.zip = 0; p.ky = Math.max(0, s)*.03; p.gz += s*.04;
}

// ---------- Kalabalık ----------
const AD = ['zeynep', 'ozan', 'satis-asistani', 'emir', 'metin-yazari', 'kaan', 'vitrin-ustasi', 'site-ustasi', 'grafiker', 'takipci', 'arastirmaci', 'vardiya-sefi'];
const kol = (p, i, o, oy, oz, e) => { const y = i ? 1 : -1; p['o' + i] = o; p['oy' + i] = -y*oy; p['oz' + i] = y*oz; p['e' + i] = e; };
const BOS = () => Object.fromEntries(['kx', 'ky', 'kz', 'kry', 'krz', 'gx', 'gy', 'gz', 'bx', 'by', 'bz', 'u0', 'u1', 'd0', 'd1', 'a0', 'a1', 'uz0', 'uz1', 'o0', 'o1', 'oy0', 'oy1', 'oz0', 'oz1', 'e0', 'e1', 'otur', 'yudum', 'zip'].map(a => [a, 0]));
// altı duruş: iki bekleyiş, alkışın iki ucu, sevincin iki ucu; her karakterinki farklı
function duruslar(i){
  const y = () => { const p = BOS(); p.uz0 = -.05; p.uz1 = .05; kol(p, 0, .03, .2, .1, -.22); kol(p, 1, .02, .2, .1, -.26); return p; }, l = [y(), y(), y(), y(), y(), y()], [a, b, c, d, e, g] = l;
  a.krz = .04; a.kx = .03; a.gz = -.05; a.by = .25; b.by = -.3; b.krz = -.04; b.kx = -.03;
  [q => kol(q, 0, .35, 1.05, .62, -1.35), q => { kol(q, 0, -.18, .75, .16, -1.5); kol(q, 1, -.12, .8, .16, -1.38); }, q => kol(q, 1, -1.05, .3, .1, -1.15), q => { kol(q, 0, .32, .5, .06, -.5); kol(q, 1, .32, .5, .06, -.5); }, q => { kol(q, 1, -.5, .62, .02, -2.12); kol(q, 0, -.22, .8, .12, -1.5); }, q => kol(q, 1, -.36, .4, .1, -1.5)][i % 6](b);
  const h = [-.82, -1.2, -.7, -2.4, -1.0][i % 5], e0 = h < -2 ? -.62 : -1.35; [[c, .75], [d, .28]].forEach(([q, k]) => { kol(q, 0, h, k, h < -2 ? .16 : .06, e0); kol(q, 1, h - (i % 3)*.08, k, h < -2 ? .16 : .06, e0); q.bx = -.08; });
  [[e, 1], [g, -1]].forEach(([q, s]) => { q.bx = -.2; q.gz = s*.06; q.krz = -s*.04; const n = i % 4; if (n === 0){ kol(q, 0, -2.55 + s*.2, .1, .34, -.45 + s*.2); kol(q, 1, -2.55 - s*.2, .1, .34, -.45 - s*.2); } else if (n === 1){ kol(q, 1, s > 0 ? -2.8 : -2.2, .1, .16, s > 0 ? -.25 : -1.2); kol(q, 0, -.3, .5, .12, -1.4); } else if (n === 2){ kol(q, 0, -2.5, .05, .3 + s*.32, -.4 - s*.25); } else { kol(q, 0, -2.7, .1, .2 + s*.2, -.3); kol(q, 1, -2.7, .1, .2 - s*.2, -.3); } });
  return l;
}

export async function kalabalikKur(THREE, {G, MOBIL, SAKIN, tohum, ZEMIN, dolu, partiDolu, parilti}){
  const u = {uT:{value:0}, uVur:{value:0}, uAl:{value:0}, uSe:{value:0}, uDa:{value:0}, uKam:{value:new THREE.Vector3()}}, r = tohum(28122200), N = MOBIL ? 72 : 144;
  const b = await fetch(new URL('./karakter/kalabalik.bin', import.meta.url)).then(y => y.ok ? y.arrayBuffer() : Promise.reject(new Error('kalabalik'))), hn = new DataView(b).getUint32(0, true), hl = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hn)));
  // öğretmen Zeynep, güvenlikçiler Ozan ve Kaan, vale Emir (AD sırasında 0, 1, 5, 3) ön sırada, kendi renkleriyle
  const personel = ([z, o, e, k]) => [z, o, [z[0] - .75, z[1] + .75], e, [o[0] + .75, o[1] + .7], k];
  // yerler: iki yanda sahneye dönük salon düzeni, partide pistin çevresi
  const yerSec = (aday, bos, hedef, on) => { const l = on.map(([x, z]) => [x, z, Math.atan2(hedef[0] - x, hedef[1] - z)]); for (let d = 0; d < 6000 && l.length < N; d++){ const [x, z] = aday(); if (bos(x, z) && l.every(q => Math.hypot(q[0] - x, q[1] - z) > .6)) l.push([x, z, Math.atan2(hedef[0] - x, hedef[1] - z) + (r() - .5)*.7]); } return l; };
  const salon = yerSec(() => { const s = r() < .5 ? -1 : 1; return [s*(1.75 + Math.pow(r(), 1.25)*6.4), 17.2 + Math.pow(r(), .9)*9.2]; }, (x, z) => dolu.every(q => Math.hypot(q[0] - x, q[1] - z) > .62), [0, 14.4], personel([[-3.45, 17.3], [3.45, 17.2], [3.6, 18.2], [-3.55, 18.3]]));
  const parti = yerSec(() => [(r() - .5)*15.5, 17 + r()*10.5], (x, z) => !(Math.abs(x) < 4.1 && z < 21.7) && !(Math.abs(x) < .9 && z > 21) && partiDolu.every(q => Math.hypot(q[0] - x, q[1] - z) > q[2]), [0, 18.65], personel([[-4.6, 19.4], [4.6, 19.2], [4.7, 20.3], [-4.7, 20.5]]));
  const grup = new THREE.Group(); G.add(grup); const o = new THREE.Object3D(), aglar = [], v = new THREE.Vector3(), yer = [];
  const mal = map => { const m = new THREE.MeshStandardMaterial({map, color:new THREE.Color(1.28, 1.28, 1.28), emissive:0xffffff, emissiveMap:map, emissiveIntensity:.13, roughness:.8, envMapIntensity:.8});
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = `uniform float uT, uVur, uAl, uSe, uDa; uniform vec3 uKam; attribute vec3 q1, q2, q3, q4, q5; attribute vec4 kisi; varying float vTon;
      ` + s.vertexShader.replace('#include <begin_vertex>', `float f = kisi.x, g = kisi.y; vTon = kisi.z;
        vec3 transformed = mix(position, q1, smoothstep(-.25, .25, sin(uT*(.17 + .12*g) + f*41.)));
        float al = uAl*smoothstep(-.85, -.45, sin(uT*(.5 + .4*g) + f*30.)), se = clamp(uSe*1.5 - .5*f, 0., 1.)*smoothstep(.55 - uSe*1.2, .95 - uSe*1.2, sin(uT*(.55 + .5*f) + g*37.));
        transformed = mix(transformed, mix(q2, q3, .5 + .5*sin(uT*(7.5 + 4.5*g) + f*50.)), al*(1. - se)); transformed = mix(transformed, mix(q4, q5, .5 + .5*sin(uT*(3.8 + 2.4*f) + g*50.)), se);
        float dans = uDa*(.55 + .45*g), vur = uVur*3.14159 + (f - .5)*.7; transformed.x += transformed.y*(sin(uT*(.6 + .5*f) + g*20.)*.018 + sin(vur*.5)*.06*dans); transformed.z += transformed.y*sin(uT*(.45 + .4*g) + f*20.)*.014;
        { float yan = step(0., position.x)*2. - 1., kalk = max(0., yan*sin(vur))*uDa, alt = 1. - smoothstep(.03, .42, position.y); transformed.y += kalk*.12*alt; transformed.z += kalk*.07*alt*smoothstep(.0, .2, position.y + .1); }   // ayaklar sırayla kalkıp vuruşta yere basar
        transformed.y += abs(sin(vur))*.05*dans + se*step(.45, g)*abs(sin(uT*(4.4 + 1.6*f) + f*9.))*.13;
        { vec3 w = (modelMatrix*instanceMatrix*vec4(0., 0., 0., 1.)).xyz; if (distance(w.xz, uKam.xz) < 1.7 && uKam.y - w.y < 2.4) transformed *= 0.; }   // kameranın önünü kapatan kişi gizlenir`);
      s.fragmentShader = 'varying float vTon;\n' + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        { vec3 k = diffuseColor.rgb; float b = max(k.r, max(k.g, k.b)), a = min(k.r, min(k.g, k.b)), d = (b - a)/max(b, .001), ten = step(k.g - .01, k.r)*step(k.b - .01, k.g); vec3 e = vec3(.57735); float c = cos(vTon), n = sin(vTon); vec3 y = max(vec3(0.), k*c + cross(e, k)*n + e*dot(e, k)*(1. - c)); y = mix(vec3(dot(y, vec3(.3, .59, .11))), y, .72); diffuseColor.rgb = mix(y, k, ten); }   // giysi rengi değişir; ten, saç gibi sıcak renkler değişmez`).replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= diffuseColor.rgb;'); };
    m.customProgramCacheKey = () => 'kalabalik'; return m; };
  const boylar = salon.map(() => .93 + r()*.13);
  await Promise.all(AD.map(async (ad, i) => { const c = await cizgiKarakter(THREE, ad, {MOBIL:true, tembel:true}).catch(() => null); if (!c || !hl[ad]) return; const m = c.ag[1], g = m.geometry, x = new Uint16Array(b, 4 + hn + hl[ad][0]*2, hl[ad][1]), es = new Map(), say = [], ix = new Uint16Array(x.length); x.forEach((q, j) => { let y = es.get(q); if (y === undefined){ y = say.length; es.set(q, y); say.push(q); } ix[j] = y; });
    const yeni = new THREE.InstancedBufferGeometry(); yeni.setIndex(new THREE.BufferAttribute(ix, 1)); [['normal', 3], ['uv', 2]].forEach(([a, n]) => { const k = g.attributes[a], f = new Float32Array(say.length*n); say.forEach((q, j) => { f[j*n] = k.getX(q); f[j*n + 1] = k.getY(q); if (n === 3) f[j*n + 2] = k.getZ(q); }); yeni.setAttribute(a, new THREE.BufferAttribute(f, n)); });
    c.kok.position.set(0, 0, 0); duruslar(i).forEach((p, n) => { for (let q = 0; q < 40; q++) c.poz(p); c.kok.updateMatrixWorld(true); m.skeleton.update(); const f = new Float32Array(say.length*3); say.forEach((q, j) => { m.getVertexPosition(q, v); v.toArray(f, j*3); }); yeni.setAttribute(n ? 'q' + n : 'position', new THREE.BufferAttribute(f, 3)); });
    const kisi = [], no = []; for (let j = i; j < N; j += AD.length){ no.push(j); const n = Math.floor(j/AD.length); kisi.push(r(), r(), n === 0 ? 0 : ((n*2.39996) % 6.283) - 3.14, 0); } yeni.setAttribute('kisi', new THREE.InstancedBufferAttribute(new Float32Array(kisi), 4));
    const map = m.material.map; m.geometry.dispose(); m.material.dispose(); const im = new THREE.InstancedMesh(yeni, mal(map), no.length); im.frustumCulled = false; im.receiveShadow = false; aglar.push([im, no]); grup.add(im); }));
  // ayak altı gölgesi ve karanlıkta telefon ışıkları
  const golge = new THREE.InstancedMesh(new THREE.CircleGeometry(.34, 14).rotateX(-Math.PI/2), new THREE.MeshBasicMaterial({color:0x000000, transparent:true, opacity:.3, depthWrite:false}), N); golge.frustumCulled = false; grup.add(golge);
  const ig = new THREE.BufferGeometry(), ip = new Float32Array(N*3), isik = new THREE.Points(ig, new THREE.PointsMaterial({map:parilti, color:0xDCE9FF, size:.34, transparent:true, opacity:0, depthWrite:false, blending:THREE.AdditiveBlending})); ig.setAttribute('position', new THREE.BufferAttribute(ip, 3)); isik.frustumCulled = false; grup.add(isik);
  let duzen = null; const diz = l => { aglar.forEach(([im, no]) => { no.forEach((j, n) => { const q = l[j]; if (q){ o.position.set(q[0], ZEMIN + .005, q[1]); o.rotation.set(0, q[2], 0); o.scale.setScalar(boylar[j] || 1); } else o.scale.setScalar(0); o.updateMatrix(); im.setMatrixAt(n, o.matrix); }); im.instanceMatrix.needsUpdate = true; });
    for (let j = 0; j < N; j++){ const q = l[j]; o.position.set(q ? q[0] : 0, ZEMIN + .012, q ? q[1] : 0); o.rotation.set(0, 0, 0); o.scale.setScalar(q ? 1 : 0); o.updateMatrix(); golge.setMatrixAt(j, o.matrix); yer[j] = q && (j*7 % 10) < 6 ? q : null; } golge.instanceMatrix.needsUpdate = true; };
  let sa = 0, ss = 0, sd = 0;
  return {N, guncelle(T, dt, {alkis = 0, sevinc = 0, dans = 0, vurus = 0, isiklar = 0, partide = false}, kamera){
    const l = partide ? parti : salon; if (duzen !== l){ duzen = l; diz(l); } const h = 1 - Math.exp(-dt*4); sa += (alkis - sa)*h; ss += (sevinc - ss)*h; sd += (dans - sd)*h;
    u.uT.value = (SAKIN ? .3 : 1)*(((T % 3600) + 3600) % 3600); u.uVur.value = vurus % 4000; u.uAl.value = yum(sa); u.uSe.value = ss*(SAKIN ? .3 : 1); u.uDa.value = SAKIN ? 0 : sd; kamera.getWorldPosition(u.uKam.value);
    isik.material.opacity = isiklar*.85; isik.visible = isiklar > .01; if (isik.visible){ for (let j = 0; j < N; j++){ const q = yer[j]; if (q){ ip[j*3] = q[0] + Math.sin(T*1.1 + j)*.09; ip[j*3 + 1] = ZEMIN + 1.92 + (j*13 % 7)*.03; ip[j*3 + 2] = q[1] - .12; } else ip[j*3 + 1] = -50; } ig.attributes.position.needsUpdate = true; } }};
}
