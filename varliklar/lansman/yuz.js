// Umay'ın yüzü: ağız, kaş ve göz altı, yakın ağın dokusunu yüz üstünde kaydırarak oynar. Yeni doku inmez.
// Ölçüler yüzün çizim birimindedir (kafa kemiği y 505, gözler y 565); DOKU, yüzdeki x ve y'yi doku konumuna çevirir.
import {AGIZ} from './agiz.js';
const DOKU = {a:[1.50730489, .279121924], x:[1.52775e-4, 2.09260991e-3], y:[-2.08878017e-3, 1.77042e-4]};
const son = (a, i) => parseInt(a[i], 36)/35;

export function yuzKur(THREE, v){
  const u = {uAg:{value:new THREE.Vector4()}, uKas:{value:new THREE.Vector4()}}, islenen = new WeakSet();   // uAg: açıklık, genişlik, gülümseme, çene; uKas: kaş, iç kaş, göz altı
  const isle = m => { islenen.add(m); const px = v.px.toFixed(9), eski = m.material.onBeforeCompile;
    m.material.onBeforeCompile = s => { eski?.(s); Object.assign(s.uniforms, u);
      s.vertexShader = 'uniform vec4 uAg; varying vec3 vYuz;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vYuz = position/${px}; { float on = smoothstep(30., 50., vYuz.z)*(1. - smoothstep(18., 34., abs(vYuz.x))); transformed.y -= uAg.w*3.4*${px}*on*smoothstep(526., 512., vYuz.y)*smoothstep(492., 503., vYuz.y); }`);
      const govde = `uniform vec4 uAg, uKas; varying vec3 vYuz; vec4 yuzIc; vec2 yuzKay;
        vec2 yuzYer(vec2 p){ return vec2(${DOKU.a.join(', ')}) + p.x*vec2(${DOKU.x.join(', ')}) + p.y*vec2(${DOKU.y.join(', ')}); }
        void yuzHesap(vec2 uv){
          yuzIc = vec4(0.); yuzKay = vec2(0.); vec2 p = vYuz.xy; if (vYuz.z < 28. || abs(p.x) > 46. || p.y < 503. || p.y > 604. || distance(uv, yuzYer(p)) > .016) return;
          vec2 d = vec2(0.); float o = uAg.x, g = 19.*(1. + uAg.y*.16)*(1. - .1*o), orta = 526.6 + 4.7*min(1.6, p.x*p.x/400.), x = p.x/g, kubbe = sqrt(max(0., 1. - x*x)), yan = exp(-pow(abs(p.x)/30., 4.));
          float ust = 2.1*o*kubbe, alt = 10.5*o*pow(kubbe, 1.25), y = p.y - orta;
          if (y < ust && y > -alt && o > .02){ float k = .45, ic = smoothstep(0., k, ust - y)*smoothstep(0., k, y + alt); vec3 c = mix(vec3(.10, .012, .016), vec3(.26, .04, .045), smoothstep(-2., -9., y));
            float dil = smoothstep(1.1, .75, length(vec2(p.x/11., (y + alt + .6)/(1.2 + 4.2*o)))); c = mix(c, vec3(.60, .16, .15), dil*.85);
            float dis = smoothstep(ust - 3.5, ust - 2.9, y)*smoothstep(.93, .8, abs(x))*smoothstep(.1, .3, o); c = mix(c, vec3(.90, .87, .82)*(.72 + .28*smoothstep(1., .3, abs(x))), dis); yuzIc = vec4(c, ic); }
          if (y >= 0.) d.y -= min(ust, y)*exp(-max(0., y - ust)/7.); else d.y += min(alt, -y)*exp(-max(0., -y - alt)/11.);
          float agizda = exp(-pow((p.y - 526.)/13., 2.))*yan; d.x -= p.x*uAg.y*.15*agizda; d.y -= uAg.z*2.6*min(1.5, p.x*p.x/400.)*agizda;   // dudak köşeleri
          float kas = smoothstep(580., 588., p.y)*(1. - smoothstep(596., 603., p.y))*smoothstep(6., 13., abs(p.x))*(1. - smoothstep(38., 45., abs(p.x))); d.y -= kas*(uKas.x*3.6 + uKas.y*3.2*(1. - smoothstep(12., 32., abs(p.x))));
          float goz = smoothstep(546., 554., p.y)*(1. - smoothstep(558., 564., p.y))*smoothstep(10., 18., abs(p.x))*(1. - smoothstep(38., 45., abs(p.x))); d.y -= goz*uKas.z*4.;
          yuzKay = yuzYer(d) - yuzYer(vec2(0.)); }`;
      const ornek = (parca, ad, yv) => THREE.ShaderChunk[parca].replaceAll(`texture2D( ${ad}, ${yv} )`, `textureGrad( ${ad}, ${yv} + yuzKay, dFdx( ${yv} ), dFdy( ${yv} ) )`);
      s.fragmentShader = govde + '\n' + s.fragmentShader.replace('#include <map_fragment>', 'yuzHesap(vMapUv);\n' + ornek('map_fragment', 'map', 'vMapUv') + '\ndiffuseColor.rgb = mix(diffuseColor.rgb, yuzIc.rgb*.8, yuzIc.a);')
        .replace('#include <emissivemap_fragment>', ornek('emissivemap_fragment', 'emissiveMap', 'vEmissiveMapUv') + '\ntotalEmissiveRadiance *= 1. - .8*yuzIc.a;'); };
    m.material.customProgramCacheKey = () => 'umay-yuz'; m.material.needsUpdate = true; };
  let sa = 0, sg = 0; const sk = [0, 0, 0, 0];
  // soz: çalan cümle ve içindeki saniye; duygu: {gul, kas, ic, goz}
  return (soz, yer, duygu, T, dt) => {
    const m = v.ag?.[0]; if (!m) return; if (!islenen.has(m)) isle(m);
    const a = soz && AGIZ[soz], i = Math.floor(yer*30)*2; let ac = 0, ge = 0; if (a && i >= 0 && i + 1 < a.length){ const k = yer*30 % 1, j = Math.min(i + 2, a.length - 2); ac = son(a, i)*(1 - k) + son(a, j)*k; ge = (son(a, i + 1)*(1 - k) + son(a, j + 1)*k)*2 - 1; }
    const h = 1 - Math.exp(-dt*30), y = 1 - Math.exp(-dt*5); sa += (ac - sa)*h; sg += (ge - sg)*(1 - Math.exp(-dt*16)); [duygu.gul, duygu.kas + ac*.25, duygu.ic, duygu.goz].forEach((q, n) => { sk[n] += (q - sk[n])*y; });
    u.uAg.value.set(sa, sg*Math.min(1, sa*2.5) + sk[0]*.35, sk[0], sa); u.uKas.value.set(sk[1], sk[2], sk[3], 0); };
}
