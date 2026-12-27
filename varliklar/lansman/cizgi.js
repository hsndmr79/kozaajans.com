// Çizimden (ön, yan, arka görünüş) yapılmış 3B karakterler: tek iskelet, yakın ve uzak ağ. Paket: karakter/<ad>.bin + iki doku.
// tembel: önce yalnız hafif uzak ağ (<ad>-uzak.bin) iner; ayrıntılı ağ, kamera karaktere yaklaşınca gelir.
export async function cizgiKarakter(THREE, ad, {MOBIL = false, tembel = false} = {}){
  const yol = u => new URL('./karakter/' + ad + u, import.meta.url), al = u => fetch(yol(u)).then(y => y.ok ? y.arrayBuffer() : Promise.reject(new Error(u)));
  const doku = async u => { const t = new THREE.Texture(await createImageBitmap(new Blob([await al(u)], {type:'image/webp'}), {imageOrientation:'none', premultiplyAlpha:'none'})); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = MOBIL ? 2 : 4; t.needsUpdate = true; return t; };
  const oku = b => { const n = new DataView(b).getUint32(0, true); return {b, bas:4 + n, h:JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)))}; };
  const [bb, uzakD, yakinD] = await Promise.all([al(tembel ? '-uzak.bin' : '.bin'), doku('-uzak.webp'), tembel ? null : doku('-yakin.webp')]), P = oku(bb), h = P.h, px = h.px, V = q => new THREE.Vector3(...q).multiplyScalar(px);
  const kok = new THREE.Group(), K = {}, ust = {govde:'kalca', bas:'govde', o0:'govde', d0:'o0', o1:'govde', d1:'o1', u0:'kalca', z0:'u0', a0:'z0', u1:'kalca', z1:'u1', a1:'z1', kuyruk:'bas'}, adlar = ['kalca', 'govde', 'bas', 'o0', 'd0', 'o1', 'd1', 'u0', 'z0', 'a0', 'u1', 'z1', 'a1', 'kuyruk'].filter(a => h.kemik[a]);
  adlar.forEach(a => { const k = K[a] = new THREE.Bone(), u = ust[a]; k.position.copy(V(h.kemik[a])); if (u) k.position.sub(V(h.kemik[u])); (u ? K[u] : kok).add(k); });
  kok.updateMatrixWorld(true); const iskelet = new THREE.Skeleton(adlar.map(a => K[a]));
  const agYap = ({b, bas}, d, dk) => { const g = new THREE.BufferGeometry(), di = (T, q, n, nr) => new THREE.BufferAttribute(new T(b, bas + d[q][0], d[q][1]), n, nr), p = di(Int16Array, 'p', 4), n = p.count, f = new Float32Array(n*3); for (let j = 0; j < n; j++) for (let e = 0; e < 3; e++) f[j*3 + e] = p.array[j*4 + e]*h.olcek;
    const nr = di(Int8Array, 'n', 4), fn = new Int8Array(nr.array); g.setAttribute('position', new THREE.BufferAttribute(f, 3)); { const m = new Float32Array(n*3); for (let j = 0; j < n; j++) for (let e = 0; e < 3; e++) m[j*3 + e] = fn[j*4 + e]/127; g.setAttribute('normal', new THREE.BufferAttribute(m, 3)); }
    g.setAttribute('uv', di(Uint16Array, 't', 2, true)); g.setAttribute('skinIndex', di(Uint8Array, 'i', 4)); g.setAttribute('skinWeight', di(Uint8Array, 'w', 4, true)); g.setIndex(di(Uint16Array, 'x', 1));
    const m = new THREE.SkinnedMesh(g, new THREE.MeshStandardMaterial({map:dk, color:new THREE.Color(1.28, 1.28, 1.28), emissive:0xffffff, emissiveMap:dk, emissiveIntensity:.13, roughness:.78, envMapIntensity:.8})); m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .9, 0), 1.6); m.receiveShadow = true; kok.add(m); m.bind(iskelet, new THREE.Matrix4()); return m; };
  const ag = [yakinD && agYap(P, h.lod[0], yakinD), agYap(P, h.lod.at(-1), uzakD)]; let silindi = false, istek = null;
  // göz kırpma: göz küresinin üstüne inen kapak
  const kapak = new THREE.Group(), km = new THREE.MeshStandardMaterial({color:h.ten, roughness:.7}), cm = new THREE.MeshStandardMaterial({color:0x2A1A14, roughness:.8}); kapak.visible = false; K.bas.add(kapak);
  if (h.goz){ const kg = new THREE.SphereGeometry(1, 16, 12, 0, Math.PI), ck = new THREE.TorusGeometry(1, .035, 4, 16, Math.PI*.62); h.goz.forEach(q => { const o = new THREE.Group(); o.position.copy(V(q)).sub(V(h.kemik.bas)); o.scale.set(...h.gozR.map(x => x*px)); const c = new THREE.Mesh(ck, cm); c.rotation.set(0, 0, Math.PI + Math.PI*.19); c.scale.set(.8, .34, 1); c.position.set(0, -.08, .93); o.add(new THREE.Mesh(kg, km), c); kapak.add(o); }); }
  const y = a => h.kemik[a][1]*px, bacak = y('u0') - y('z0'), baldir = y('z0') - y('a0'), ayak = y('a0'), kay = y('kalca') - y('u0'), AC = .19, oturEn = bacak*Math.cos(1.5) + baldir + ayak, kal0 = K.kalca.position.clone();
  const v = {kok, kalca:K.kalca, govde:K.govde, bas:K.bas, solKol:{omuz:K.o0, dirsek:K.d0}, sagKol:{omuz:K.o1, dirsek:K.d1}, solBacak:{ust:K.u0, diz:K.z0, ayak:K.a0}, sagBacak:{ust:K.u1, diz:K.z1, ayak:K.a1}, ag, kapak, px, el:new THREE.Vector3(16*px, -120*px, 40*px)};   // el: sağ avuç (dirseğe göre)
  v.yakinGetir = () => ag[0] ? Promise.resolve() : istek ??= Promise.all([al('.bin'), doku('-yakin.webp')]).then(([q, d]) => { if (silindi) return d.dispose(); const o = oku(q), m = agYap(o, o.h.lod[0], d); m.visible = false; ag[0] = m; }).catch(() => { setTimeout(() => { istek = null; }, 15000); });
  v.poz = p => { let en = 0; for (const i of [0, 1]){ const a = p['u' + i], b = a + p['d' + i], c = b + p['a' + i], q = bacak*Math.cos(a) + baldir*Math.cos(b) + ayak*Math.cos(c); en = Math.max(en, q - .06*Math.sin(c), q + .16*Math.sin(c)); }
    K.kalca.position.set(p.kx, en + kay + (p.zip || 0) + (p.otur || 0)*(.55 - oturEn), kal0.z + p.kz); p_.y += (Math.max(-.08, Math.min(.08, en - p_.e))*1.5 - p_.y)*.3; p_.e = en; K.kalca.rotation.set(0, p.kry, p.krz); K.govde.rotation.set(p.gx, p.gy, p.gz); K.bas.rotation.set(p.bx, p.by, p.bz);
    for (const i of [0, 1]){ K['u' + i].rotation.set(p['u' + i], 0, p['uz' + i]*.6); K['z' + i].rotation.x = p['d' + i]; K['a' + i].rotation.x = p['a' + i];
      const s = i ? 1 : -1, z = p['oz' + i]*s - AC, w = Math.min(1, Math.max(0, -p['o' + i]/.7)); K['o' + i].rotation.set(p['o' + i] + Math.max(0, -1.7 - p['e' + i])*.62*(p.otur || 0)*(1 - (p.yudum || 0)), p['oy' + i]*(w*.75 + .25), s*(Math.max(z, 0)*(1 - w) + z*w)); K['d' + i].rotation.x = p['e' + i]; }
    if (p.yudum > .02 && h.goz){ kok.updateWorldMatrix(true, true); uzan(THREE, v, 1, K.bas.localToWorld(_ag.copy(agiz)), p.yudum); } };   // yudum: bardak ağza gelir
  const _ag = new THREE.Vector3(), agiz = h.goz && V([20, h.goz[0][1] - 72, h.goz[0][2] + 62]).sub(V(h.kemik.bas));
  const p_ = {y:0, e:0};   // at kuyruğu adım ve zıplamada salınır
  let uzakta = 0, kirp = 1.5; const _a = new THREE.Vector3();
  v.kare = (dt, kamera, t) => { const d = kamera.getWorldPosition(_a).distanceTo(kok.getWorldPosition(new THREE.Vector3()))/(Math.tan(kamera.fov*Math.PI/360)*2), sinir = (MOBIL ? 6 : 11)*(v.hepYakin || 1), yakin = d < sinir && !!ag[0]; if (!ag[0] && !istek && d < sinir*1.4 && kok.visible && kok.parent?.visible !== false) v.yakinGetir();
    if (MOBIL && tembel && ag[0]){ if (d < sinir*2) uzakta = 0; else if ((uzakta += dt) > 20){ const m = ag[0]; ag[0] = istek = null; m.removeFromParent(); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); } }   // telefonda uzaklaşılan kişinin ayrıntısı bellekten düşer
    if (ag[0]) ag[0].visible = yakin; ag[1].visible = !yakin; if ((kirp -= dt) < -.13) kirp = 2 + (Math.sin(t*91.7)*.5 + .5)*3.5; kapak.visible = yakin && kirp < 0; if (K.kuyruk) K.kuyruk.rotation.set(Math.sin(t*1.7)*.05 - K.bas.rotation.x*.5 + p_.y*2.2, 0, Math.sin(t*1.25)*.05 - K.bas.rotation.y*.12); };
  v.sil = () => { silindi = true; kok.removeFromParent(); ag.forEach(m => { if (!m) return; m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); }); };
  return v;
}

// eli dünyadaki bir noktaya uzatır (iki kemikli kol çözümü); w: 0-1 poza karışma
export function uzan(THREE, v, i, hedef, w = 1){
  const kol = i ? v.sagKol : v.solKol, o = kol.omuz, d = kol.dirsek, el = v.px ? new THREE.Vector3((i ? 1 : -1)*22*v.px, -120*v.px, 24*v.px) : new THREE.Vector3(0, -.31, .02); o.parent.updateWorldMatrix(true, false);
  const t = o.parent.worldToLocal(hedef.clone()).sub(o.position), a = d.position.clone(), L1 = a.length(), L2 = el.length(), u = Math.min(t.length(), (L1 + L2)*.985), e = -(Math.PI - Math.acos(Math.max(-1, Math.min(1, (L1*L1 + L2*L2 - u*u)/(2*L1*L2)))));
  const qd = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), e), dur = a.clone().add(el.applyQuaternion(qd)).normalize(), qo = new THREE.Quaternion().setFromUnitVectors(dur, t.normalize()); o.quaternion.slerp(qo, w); d.quaternion.slerp(qd, w);
}
