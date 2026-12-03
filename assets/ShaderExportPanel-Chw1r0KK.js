import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{r as t,s as n}from"./i18n-BaP3Ddlc.js";import{t as r}from"./react-CZI7_Jkm.js";import{a as i,at as a,dt as o,o as s,p as c,st as l}from"./registry-BgTVLbKH.js";import{t as u}from"./scene-colors-BhVOptPk.js";import{c as d,et as f,l as p,tt as ee}from"./graph-D5OxaRw_.js";import{t as m}from"./jsx-runtime-By8HlURe.js";import{t as h}from"./rendererSingleton-qfCyLcwD.js";import{c as te,i as g,t as _}from"./segmented-control-GUx4pPJq.js";import{t as v}from"./button-BWstQMdu.js";/* empty css               */var y=e(r(),1),b=e=>e===void 0?null:Number(e);function ne(e){let t=[],n=0,r=``;for(let i of e)i===`<`?n++:i===`>`&&n--,(i===`,`||i===`;`||i===`
`)&&n===0?(t.push(r),r=``):r+=i;t.push(r);let i=[];for(let e of t){let t=/^(?:@\S+\s+)*(\w+)\s*:\s*(.+)$/.exec(e.trim());t&&i.push({name:t[1],type:t[2].trim()})}return i}function x(e){let t=new Map;for(let n of e.matchAll(/struct\s+(\w+)\s*\{([^}]*)\}/g))t.set(n[1],ne(n[2]));let n=[];for(let r of e.matchAll(/((?:@(?:group|binding)\(\s*\d+\s*\)\s*){2})var(?:<\s*([^>]+?)\s*>)?\s+(\w+)\s*:\s*([^;]+);/g)){let e=r[4].trim(),i=r[2]?.split(`,`)[0].trim();n.push({group:b(/@group\(\s*(\d+)/.exec(r[1])?.[1]),binding:b(/@binding\(\s*(\d+)/.exec(r[1])?.[1]),kind:i??(/^texture/.test(e)?`texture`:/^sampler/.test(e)?`sampler`:`handle`),name:r[3],type:e,fields:t.get(e)??[]})}return n}function S(e){let t=[],n=/(?:layout\s*\(([^)]*)\)\s*)?uniform\s+(\w+)\s*\{([^}]*)\}\s*(\w*)\s*;/g;for(let r of e.matchAll(n)){let e=[];for(let t of r[3].matchAll(/(?:(?:highp|mediump|lowp)\s+)?(\w+)\s+(\w+)(\[[^\]]*\])?\s*;/g))e.push({name:t[2],type:t[1]+(t[3]??``)});t.push({group:null,binding:b(/binding\s*=\s*(\d+)/.exec(r[1]??``)?.[1]),kind:`block`,name:r[4]||r[2],type:r[2],fields:e})}for(let r of e.replace(n,``).matchAll(/(?:layout\s*\(([^)]*)\)\s*)?uniform\s+(?:(?:highp|mediump|lowp)\s+)?(\w+)\s+(\w+)(\[[^\]]*\])?\s*;/g))t.push({group:null,binding:b(/binding\s*=\s*(\d+)/.exec(r[1]??``)?.[1]),kind:`uniform`,name:r[3],type:r[2]+(r[4]??``),fields:[]});return t}function re(e,t){return t===`WGSL`?x(e):S(e)}var C={f32:1,vec2f:2,vec3f:3,vec4f:4},ie=[`f32`,`f32`,`vec2f`,`vec3f`,`vec4f`],ae=`fs_main`;function w(e){let t=Number(e);if(!Number.isFinite(t))throw new D(n(`parâmetro numérico inválido (NaN/infinito)`));let r=String(t);return/[.eE]/.test(r)?r:`${r}.0`}var T=e=>({code:w(e),type:`f32`});function oe(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function E(e){let t=String(e).trim(),r=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);if(!r)throw new D(n(`cor "{s}" fora do formato #rrggbb`,{s:t}));let i=r[1].length===3?[...r[1]].map(e=>e+e).join(``):r[1];return{code:`vec3f(${[0,2,4].map(e=>oe(parseInt(i.slice(e,e+2),16)/255)).map(w).join(`, `)})`,type:`vec3f`}}var D=class extends Error{};function O(e,t){let n=C[e.type],r=C[t];return n===r?e.code:n>r?r===1?`(${e.code}).x`:`(${e.code}).${`xyz`.slice(0,r)}`:r===4&&n>1?`vec4f(${O(e,`vec3f`)}, 1.0)`:n===2?`vec3f(${e.code}, 0.0)`:`${t}(${e.code})`}function se(...e){return ie[Math.max(...e.map(e=>C[e.type]))]}var k=(e,t,n)=>{let r=se(t,n);return{code:`(${O(t,r)} ${e} ${O(n,r)})`,type:r}},A=(e,t)=>k(`+`,e,t),j=(e,t)=>k(`-`,e,t),M=(e,t)=>k(`*`,e,t),N=(e,t)=>k(`/`,e,t);function P(e,...t){let n=se(...t);return{code:`${e}(${t.map(e=>O(e,n)).join(`, `)})`,type:n}}var F=(e,t)=>({code:`${e}(${t.code})`,type:t.type}),I=(e,t)=>({code:`(${e.code}).${t}`,type:`f32`}),L=e=>({code:O(e,`vec3f`),type:`vec3f`}),ce=w(Math.PI*2),R=`vec3f(0.2126, 0.7152, 0.0722)`,le={hash21:`fn prism_pcg(u: u32) -> u32 {
  let state = u * 747796405u + 2891336453u;
  let word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
  return (word >> 22u) ^ word;
}
fn prism_hash21(p: vec2f) -> f32 {
  return f32(prism_pcg(bitcast<u32>(p.x + 0.0) ^ prism_pcg(bitcast<u32>(p.y + 0.0)))) * (1.0 / 4294967296.0);
}`,hash22:`fn prism_hash22(p: vec2f) -> vec2f {
  let h0 = prism_pcg(bitcast<u32>(p.x + 0.0) ^ prism_pcg(bitcast<u32>(p.y + 0.0)));
  return vec2f(f32(h0), f32(prism_pcg(h0))) * (1.0 / 4294967296.0);
}`},z={hash21:{code:`fn prism_hash21(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453);
}`},hash22:{code:`fn prism_hash22(p: vec2f) -> vec2f {
  let q = vec2f(dot(p, vec2f(127.1, 311.7)), dot(p, vec2f(269.5, 183.3)));
  return fract(sin(q) * 43758.5453);
}`},valueNoise:{deps:[`hash21`],code:`fn prism_value_noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (f * -2.0 + 3.0);
  let a = prism_hash21(i);
  let b = prism_hash21(i + vec2f(1.0, 0.0));
  let c = prism_hash21(i + vec2f(0.0, 1.0));
  let d = prism_hash21(i + vec2f(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}`},fbm:{deps:[`valueNoise`],code:`fn prism_fbm(p: vec2f, octaves: i32) -> f32 {
  var sum = 0.0;
  var amp = 0.5;
  var freq = 1.0;
  for (var i = 0; i < octaves; i++) {
    sum = sum + prism_value_noise(p * freq) * amp;
    freq = freq * 2.0;
    amp = amp * 0.5;
  }
  return sum;
}`},wrap:{code:`fn prism_wrap(i: vec2f, period: vec2f) -> vec2f {
  return i - floor(i / period) * period;
}`},valueNoiseTile:{deps:[`hash21`,`wrap`],code:`fn prism_value_noise_tile(p: vec2f, period: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (f * -2.0 + 3.0);
  let a = prism_hash21(prism_wrap(i, period));
  let b = prism_hash21(prism_wrap(i + vec2f(1.0, 0.0), period));
  let c = prism_hash21(prism_wrap(i + vec2f(0.0, 1.0), period));
  let d = prism_hash21(prism_wrap(i + vec2f(1.0, 1.0), period));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}`},fbmTile:{deps:[`valueNoiseTile`],code:`fn prism_fbm_tile(p: vec2f, period: vec2f, octaves: i32) -> f32 {
  var sum = 0.0;
  var amp = 0.5;
  var freq = 1.0;
  for (var i = 0; i < octaves; i++) {
    sum = sum + prism_value_noise_tile(p * freq, period * freq) * amp;
    freq = freq * 2.0;
    amp = amp * 0.5;
  }
  return sum;
}`},worleyTile:{deps:[`hash22`,`wrap`],code:`fn prism_worley_f1_tile(p: vec2f, period: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  var md = 8.0;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let g = vec2f(f32(x), f32(y));
      let r = g + prism_hash22(prism_wrap(i + g, period)) - f;
      md = min(md, dot(r, r));
    }
  }
  return sqrt(md);
}`},worleyCells:{deps:[`hash21`,`hash22`,`wrap`],code:`fn prism_worley_cells(p: vec2f, period: vec2f) -> vec3f {
  let i = floor(p);
  let f = fract(p);
  var f1 = 8.0;
  var f2 = 8.0;
  var id = 0.0;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let g = vec2f(f32(x), f32(y));
      var cell = i + g;
      if (period.x > 0.0) { cell = prism_wrap(cell, period); }
      let r = g + prism_hash22(cell) - f;
      let d = dot(r, r);
      if (d < f1) {
        f2 = f1;
        id = prism_hash21(cell);
        f1 = d;
      } else {
        f2 = min(f2, d);
      }
    }
  }
  return vec3f(sqrt(f1), sqrt(f2), id);
}`},worleyEdge:{deps:[`hash22`,`wrap`],code:`fn prism_worley_point(n: vec2f, f: vec2f, g: vec2f, period: vec2f) -> vec2f {
  var cell = n + g;
  if (period.x > 0.0) { cell = prism_wrap(cell, period); }
  return g + prism_hash22(cell) - f;
}
fn prism_worley_edge(p: vec2f, period: vec2f) -> f32 {
  let n = floor(p);
  let f = fract(p);
  var md = 8.0;
  var mr = vec2f(0.0);
  var mg = vec2f(0.0);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let g = vec2f(f32(x), f32(y));
      let r = prism_worley_point(n, f, g, period);
      let d = dot(r, r);
      if (d < md) {
        md = d;
        mr = r;
        mg = g;
      }
    }
  }
  var edge = 8.0;
  for (var y = -2; y <= 2; y++) {
    for (var x = -2; x <= 2; x++) {
      let r = prism_worley_point(n, f, mg + vec2f(f32(x), f32(y)), period);
      let diff = r - mr;
      let len = length(diff);
      if (len > 0.0001) { edge = min(edge, dot((mr + r) * 0.5, diff / len)); }
    }
  }
  return edge;
}`},worley:{deps:[`hash22`],code:`fn prism_worley_f1(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  var md = 8.0;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let g = vec2f(f32(x), f32(y));
      let r = g + prism_hash22(i + g) - f;
      md = min(md, dot(r, r));
    }
  }
  return sqrt(md);
}`},mod:{code:`fn prism_mod(x: f32, y: f32) -> f32 {
  return x - y * floor(x / y);
}`},saturation:{code:`fn prism_saturation(c: vec3f, adjustment: f32) -> vec3f {
  return max(mix(vec3f(dot(c, ${R})), c, vec3f(adjustment)), vec3f(0.0));
}`},hue:{code:`fn prism_hue(c: vec3f, adjustment: f32) -> vec3f {
  let k = vec3f(0.57735, 0.57735, 0.57735);
  let cosAngle = cos(adjustment);
  return max(c * cosAngle + (cross(k, c) * sin(adjustment) + k * (dot(k, c) * (1.0 - cosAngle))), vec3f(0.0));
}`},linearToSrgb:{code:`fn prism_linear_to_srgb(linear: vec3f) -> vec3f {
  let c = clamp(linear, vec3f(0.0), vec3f(1.0));
  return select(1.055 * pow(c, vec3f(1.0 / 2.4)) - 0.055, c * 12.92, c <= vec3f(0.0031308));
}`}},ue={code:`uv`,type:`vec2f`},B=n(`Domínio 3D (Posição) depende da malha, que o quad 2D não tem`),V=e=>e.domain===`3D (Posição)`;function H(e){let t=e.uv??ue;if(t.type!==`vec2f`)throw new D(n(`a entrada UV/Coord precisa vir de um UV ou Mapping (vetor 2D)`));return t}var de=e=>{let t=Math.max(1,Math.min(8,Number(e)));return Number.isFinite(t)?Math.ceil(t):1},U=(e,t)=>({code:`vec2f(${w(e)}, ${w(t)})`,type:`vec2f`}),W=e=>Math.max(1,Math.floor(Number(e)+.5));function fe(e,t,n){if(t.tile===!0){n.helper(`worleyTile`);let r=W(t.scale);return{code:`prism_worley_f1_tile(${M(H(e),T(r)).code}, ${U(r,r).code})`,type:`f32`}}return n.helper(`worley`),{code:`prism_worley_f1(${M(H(e),T(t.scale)).code})`,type:`f32`}}var G=e=>Number(e)*Math.PI/180;function K(e,t,n,r,i,a){let o=N(j(e,T(t)),{code:`(${w(n)} - ${w(t)})`,type:`f32`});return a&&(o=P(`clamp`,o,T(0),T(1))),A(M(o,{code:`(${w(i)} - ${w(r)})`,type:`f32`}),T(r))}var pe={value:(e,t)=>({value:T(t.value)}),color:(e,t)=>({color:E(t.color)}),noise:(e,t,n)=>{if(V(t))throw new D(B);let r=Number(t.stretch??1)>0?Number(t.stretch??1):1,i=Number(t.scale)*r;if(t.tile===!0){n.helper(`fbmTile`);let r=U(W(t.scale),W(i));return{value:{code:`prism_fbm_tile(${M(H(e),r).code}, ${r.code}, ${de(t.octaves)})`,type:`f32`}}}return n.helper(`fbm`),{value:{code:`prism_fbm(${M(H(e),r===1?T(t.scale):U(Number(t.scale),i)).code}, ${de(t.octaves)})`,type:`f32`}}},voronoi:(e,t,n)=>{if(V(t))throw new D(B);let r=t.mode??`Distância`;if(r===`Distância`)return{value:fe(e,t,n)};let i=t.tile===!0?W(t.scale):0,a=M(H(e),T(i||t.scale));if(r===`Bordas`)return n.helper(`worleyEdge`),{value:{code:`prism_worley_edge(${a.code}, ${U(i,i).code})`,type:`f32`}};n.helper(`worleyCells`);let o=n.bind({code:`prism_worley_cells(${a.code}, ${U(i,i).code})`,type:`vec3f`});return{value:(e=>({code:`(${o.code}).${e}`,type:`f32`}))(`z`)}},cells:(e,t,n)=>{if(V(t))throw new D(B);return{value:N(F(`floor`,M(fe(e,t,n),T(t.steps))),T(t.steps))}},checker:(e,t,n)=>{n.helper(`mod`);let r=n.bind(M(M(H(e),T(t.scale)),T(2)));return{value:{code:`sign(prism_mod(floor(${r.code}.x) + floor(${r.code}.y), 2.0))`,type:`f32`}}},gradient:(e,t)=>{let n=H(e);switch(t.type){case`Linear Y`:return{value:I(n,`y`)};case`Radial`:return{value:P(`min`,M({code:`length(${j(n,T(.5)).code})`,type:`f32`},T(2)),T(1))};case`Angular`:return{value:A(N({code:`atan2(${j(I(n,`y`),T(.5)).code}, ${j(I(n,`x`),T(.5)).code})`,type:`f32`},{code:ce,type:`f32`}),T(.5))};default:return{value:I(n,`x`)}}},wave:(e,t,n)=>{let r=t.tile===!0;n.helper(r?`fbmTile`:`fbm`);let i=n.bind(H(e));return{value:A(M(F(`sin`,M(M(A(t.axis===`Y`?I(i,`y`):I(i,`x`),M({code:r?`prism_fbm_tile(${M(i,T(4)).code}, vec2f(4.0, 4.0), 3)`:`prism_fbm(${M(i,T(4)).code}, 3)`,type:`f32`},T(t.distort))),T(r?W(t.frequency):t.frequency)),{code:ce,type:`f32`})),T(.5)),T(.5))}},brick:(e,t,n)=>{n.helper(`hash21`);let r=T(t.scale),i=T(t.aspect??1),a=n.bind(M(H(e),r)),o=n.bind(F(`floor`,I(a,`y`))),s=n.bind(A(N(I(a,`x`),i),M(o,T(t.offset??.5)))),c=n.bind(F(`fract`,s)),l=n.bind(F(`fract`,I(a,`y`))),u=P(`clamp`,N(j(P(`min`,M(P(`min`,c,j(T(1),c)),i),P(`min`,l,j(T(1),l))),T(t.mortar)),T(Math.max(Number(t.bevel??0),1e-4))),T(0),T(1)),d=T(Number(t.scale)/Number(t.aspect??1)),f=n.bind(M(F(`floor`,N(o,r)),r)),p=n.bind(j(F(`floor`,s),M(f,T(t.offset??.5))));return{value:u,id:{code:`prism_hash21(vec2f(${j(p,M(F(`floor`,N(p,d)),d)).code}, ${j(o,f).code}))`,type:`f32`}}},dots:(e,t)=>{let n=j(F(`fract`,M(H(e),T(t.scale))),T(.5)),r=Number(t.radius);return{value:P(`smoothstep`,T(r),T(r-.03),{code:`length(${n.code})`,type:`f32`})}},mix:(e,t)=>({color:P(`mix`,e.a??E(`#000000`),e.b??E(`#ffffff`),e.fac??T(t.fac))}),blend:(e,t,n)=>{let r=n.bind(L(e.a??E(`#000000`))),i=n.bind(L(e.b??E(`#ffffff`))),a={code:`vec3f(1.0)`,type:`vec3f`},o=e=>j(a,M(e,M(j(a,r),j(a,i)))),s={Multiply:()=>M(r,i),Add:()=>A(r,i),Subtract:()=>j(r,i),Screen:()=>o(T(1)),Overlay:()=>P(`mix`,M(M(r,i),T(2)),o(T(2)),P(`step`,{code:`vec3f(0.5)`,type:`vec3f`},r)),Darken:()=>P(`min`,r,i),Lighten:()=>P(`max`,r,i),Difference:()=>F(`abs`,j(r,i)),Divide:()=>N(r,P(`max`,i,{code:`vec3f(0.0001)`,type:`vec3f`}))},c=T(t.opacity??1);return{color:P(`mix`,r,(s[String(t.mode)]??(()=>i))(),e.mask?M(c,e.mask):c)}},colorRamp:(e,t)=>{let n=P(`smoothstep`,T(t.posA),T(t.posB),e.fac??T(.5));return{color:P(`mix`,E(t.colorA),E(t.colorB),n)}},gradientMap:(e,t)=>{let n={code:`dot(${L(e.in??E(`#808080`)).code}, ${R})`,type:`f32`};return{color:P(`mix`,E(t.colorA),E(t.colorB),n)}},gradientMap4:(e,t,n)=>{let r=n.bind({code:`dot(${L(e.in??E(`#808080`)).code}, ${R})`,type:`f32`}),i=Number(t.posC??.33),a=Math.max(Number(t.posD??.66),i+.001),o=(e,t)=>P(`clamp`,N(j(r,T(e)),T(t)),T(0),T(1));return{color:P(`mix`,P(`mix`,P(`mix`,E(t.colorA),E(t.colorC),o(0,i)),E(t.colorD),o(i,a-i)),E(t.colorB),o(a,Math.max(1-a,.001)))}},heightBlend:(e,t,n)=>{let r=e.heightA??T(.5),i=e.heightB??T(.5),a=T(Math.max(1-Number(t.contrast??.9),1e-4)),o=n.bind(P(`clamp`,A(N(j(A(i,T(t.offset??0)),r),a),T(.5)),T(0),T(1)));return{color:P(`mix`,L(e.a??E(`#000000`)),L(e.b??E(`#ffffff`)),o),height:P(`mix`,r,i,o),mask:o}},brightnessContrast:(e,t)=>({color:A(A(M(j(e.in??E(`#808080`),T(.5)),T(t.contrast)),T(.5)),T(t.brightness))}),hsv:(e,t,n)=>(n.helper(`saturation`),n.helper(`hue`),{color:M({code:`prism_hue(prism_saturation(${L(e.in??E(`#808080`)).code}, ${w(t.sat)}), ${w(G(t.hue))})`,type:`vec3f`},T(t.val))}),hueShift:(e,t,n)=>(n.helper(`hue`),{color:{code:`prism_hue(${L(e.in??E(u.emerald)).code}, ${w(G(t.angle))})`,type:`vec3f`}}),posterize:(e,t)=>({color:N(F(`floor`,M(e.in??E(`#808080`),T(t.steps))),T(t.steps))}),luminance:(e,t)=>{let n={code:`dot(${L(e.in??E(`#808080`)).code}, ${R})`,type:`f32`};return{value:t.curve===`Linear`?n:P(`pow`,n,T(1/2.2))}},invert:e=>({color:j(T(1),e.in??E(`#000000`))}),levels:(e,t,n)=>{let r=P(`pow`,K(e.in??E(`#808080`),Number(t.inBlack),Number(t.inWhite),0,1,!0),T(1/Math.max(.001,Number(t.gamma)))),i=n.bind(K(r,0,1,Number(t.outBlack),Number(t.outWhite),!1));return{color:i,value:i.type===`f32`?i:{code:O(i,`f32`),type:`f32`}}},histogramScan:(e,t)=>{let n={code:`dot(${L(e.in??E(`#808080`)).code}, ${R})`,type:`f32`},r=Math.max(1-Number(t.contrast??.5),1e-4);return{value:P(`clamp`,N(j(n,T((1-Number(t.position??.5))*(r+1)-r)),T(r)),T(0),T(1))}},uv:()=>({uv:ue}),mapping:(e,t)=>{let n=G(t.rotate),r=H(e),i=A({code:`(mat2x2f(cos(${w(n)}), sin(${w(n)}), -sin(${w(n)}), cos(${w(n)})) * ${j(r,T(.5)).code})`,type:`vec2f`},T(.5)),a={code:`vec2f(${w(t.offsetX)}, ${w(t.offsetY)})`,type:`vec2f`};return{uv:A(M(i,T(t.scale)),a)}},directionalWarp:(e,t)=>{let n=G(t.angle??0),r=U(Math.cos(n),Math.sin(n));return{uv:A(H(e),M(r,e.amount?M(T(t.intensity),e.amount):T(t.intensity)))}},displacement:(e,t)=>({height:M(j(e.height??T(0),T(t.midlevel)),T(t.scale))}),separateRGB:(e,t,n)=>{let r=n.bind(L(e.in??E(`#000000`)));return{r:{code:`${r.code}.x`,type:`f32`},g:{code:`${r.code}.y`,type:`f32`},b:{code:`${r.code}.z`,type:`f32`}}},combineRGB:(e,t)=>{let r=r=>{let i=e[r]??T(t[r]);if(i.type!==`f32`)throw new D(n(`a entrada {v0} precisa ser um float`,{v0:r.toUpperCase()}));return i.code};return{color:{code:`vec3f(${r(`r`)}, ${r(`g`)}, ${r(`b`)})`,type:`vec3f`}}},math:(e,t)=>{let n=e.a??T(t.a),r=e.b??T(t.b);switch(t.op){case`Add`:return{value:A(n,r)};case`Subtract`:return{value:j(n,r)};case`Power`:return{value:P(`pow`,n,r)};case`Min`:return{value:P(`min`,n,r)};case`Max`:return{value:P(`max`,n,r)};default:return{value:M(n,r)}}},clamp:(e,t)=>({value:P(`clamp`,e.in??T(0),T(t.min),T(t.max))}),remap:(e,t)=>({value:K(e.in??T(0),Number(t.inLow),Number(t.inHigh),Number(t.outLow),Number(t.outHigh),!1)}),step:(e,t)=>({value:P(`step`,T(t.edge),e.in??T(0))}),smoothstep:(e,t)=>({value:P(`smoothstep`,T(t.low),T(t.high),e.in??T(0))}),time:(e,t,n)=>{n.usesTime();let r=M({code:`u.time`,type:`f32`},T(t.speed));switch(t.mode){case`Saw`:return{value:F(`fract`,r)};case`Raw`:return{value:r};default:return{value:A(M(F(`sin`,M(A(r,T(.75)),T(Math.PI*2))),T(.5)),T(.5))}}},reroute:e=>({out:e.in??E(`#000000`)}),expression:(e,t,r)=>{let i;try{i=l(String(t.expr??`0.5 + 0.5 * sin((x + y) * tau * 4)`))}catch(e){throw e instanceof a?Error(n(`fórmula: {message} (posição {v1})`,{message:e.message,v1:e.at+1}),{cause:e}):e}return{value:me(i,e,r)}},tile:(e,t,n)=>{n.helper(`hash21`);let r=W(t.countX??8),i=W(t.countY??8),a=n.bind(M(H(e),U(r,i))),o=n.bind(F(`floor`,I(a,`y`))),s=j(o,M(T(2),F(`floor`,N(A(o,T(.5)),T(2))))),c=n.bind(A(I(a,`x`),M(s,T(t.offset??0)))),l=n.bind(j({code:`vec2f(fract(${c.code}), fract(${I(a,`y`).code}))`,type:`vec2f`},T(.5))),u=F(`abs`,I(l,`x`)),d=F(`abs`,I(l,`y`)),f=String(t.shape??`Quadrado`),p=M(f===`Círculo`||f===`Mancha`?{code:`length(${l.code})`,type:`f32`}:f===`Losango`?A(u,d):P(`max`,u,d),T(2)),ee=T(t.size??.8),m=f===`Mancha`?P(`clamp`,j(T(1),N(p,T(Math.max(Number(t.size??.8),1e-4)))),T(0),T(1)):P(`clamp`,N(j(ee,p),T(Math.max(Number(t.softness??.02),1e-4))),T(0),T(1)),h=(e,t)=>j(e,M(T(t),F(`floor`,N(A(e,T(.5)),T(t)))));return{value:m,id:{code:`prism_hash21(vec2f(${h(F(`floor`,c),r).code}, ${h(o,i).code}))`,type:`f32`}}}};function me(e,t,r){let i=e=>me(e,t,r),a=e=>({code:O(e,`f32`),type:`f32`}),o=(e,t)=>{let n=r.bind(e),i=r.bind(t);return j(n,M(i,F(`floor`,N(n,i))))};switch(e.k){case`num`:return T(e.v);case`var`:return e.name===`t`?(r.usesTime(),{code:`u.time`,type:`f32`}):e.name===`x`||e.name===`y`?I(H(t),e.name):t[e.name]?a(t[e.name]):T(0);case`neg`:{let t=i(e.a);return{code:`(-${t.code})`,type:t.type}}case`bin`:{let t=i(e.a),n=i(e.b);switch(e.op){case`+`:return A(t,n);case`-`:return j(t,n);case`*`:return M(t,n);case`/`:return N(t,n);case`%`:return o(t,n);case`^`:return P(`pow`,t,n);case`>=`:return P(`step`,n,t);case`<=`:return P(`step`,t,n);case`>`:return j(T(1),P(`step`,t,n));case`<`:return j(T(1),P(`step`,n,t))}break}case`call`:{let t=e.args.map(i);switch(e.fn){case`atan2`:return P(`atan2`,t[0],t[1]);case`round`:return F(`floor`,A(t[0],T(.5)));case`mod`:return o(t[0],t[1]);case`saturate`:return P(`clamp`,t[0],T(0),T(1));case`length`:return{code:`length(vec2f(${O(t[0],`f32`)}, ${O(t[1],`f32`)}))`,type:`f32`};case`hash`:return r.helper(`hash21`),{code:`prism_hash21(vec2f(${O(t[0],`f32`)}, ${O(t[1],`f32`)}))`,type:`f32`};default:return t.length===1?F(e.fn,t[0]):P(e.fn,...t)}}}throw Error(n(`fórmula: termo desconhecido`))}var q=n(`depende da malha 3D (posição, normal ou câmera), que o quad 2D não tem`),J=n(`amostra vizinhos num render target (passo extra que o preview do Registry não tem)`),Y=n("geometria sai em CPU, e o `.exp` e o preview do Registry são só 2D"),X=n(`depende de entrada ao vivo do app, que o preview do Registry não tem`),Z=n(`nó de partículas (VFX): o preview do Registry é um fragment 2D`),he={pointer:X,camera:X,viewport:X,objectInfo:X,audioInput:X,primitive:Y,deform:Y,scatter:Y,instanceInfo:n(`lê o atributo de cada instância, que o quad 2D não tem`),geometryOutput:Y,data:n(`tabela numa textura: o preview do Registry só recebe resolution e time, sem texturas`),imageTexture:n(`textura de imagem: o preview do Registry só recebe resolution e time, sem texturas`),position:q,meshMap:q,fresnel:q,spectralDispersion:n(`depende da normal e da câmera da malha 3D e, na refração, do ambiente da cena`),normalMap:q,bump:q,sobelNormal:J,blur:J,heightAO:J,edgeWear:J,slopeBlur:J,tileSampler:J,particle:Z,emitter:Z,motion:Z,turbulence:Z,vortex:Z,attractor:Z,sizeOverLife:Z,colorOverLife:Z,fade:Z,sprite:Z,[s]:Z};[...Object.keys(pe)];function ge(e){let r=(e,t=[])=>({wgsl:null,animated:!1,errors:e,unsupported:t});if(f(e))return r([`O grafo contém um ciclo.`]);let i=e.nodes.find(e=>e.type===c);if(!i)return r([e.nodes.some(e=>e.type===`vfxOutput`)?n(`Só grafos de material exportam para o Registry: o preview dele é um fragment 2D, sem partículas.`):n(`Adicione um node Material Output.`)]);let a=new Map(e.nodes.map(e=>[e.id,e])),s=new Map;for(let t of e.edges){let e=s.get(t.target)??[];e.push(t),s.set(t.target,e)}let l=new Set,u=(s.get(i.id)??[]).filter(e=>e.targetHandle===`color`).map(e=>e.source);for(;u.length;){let e=u.pop();if(!l.has(e)){l.add(e);for(let t of s.get(e)??[])u.push(t.source)}}let d=new Set,p=e=>{if(!d.has(e)){for(let t of z[e].deps??[])p(t);d.add(e)}},m=[],h=!1,te=0,g={helper:p,bind:e=>{let t=`v${te++}`;return m.push(`  let ${t} = ${e.code};`),{code:t,type:e.type}},usesTime:()=>{h=!0}},_=new Map,v=e=>{let t={};for(let n of s.get(e)??[]){let e=_.get(n.source);e&&(t[n.targetHandle]=e[n.sourceHandle])}return t},y=[],b=[];for(let t of ee(e)){if(!l.has(t))continue;let e=a.get(t),r=v(t);if(e.muted){let e=Object.values(r).find(e=>e!==void 0);_.set(t,new Proxy({},{get:()=>e}));continue}let i=pe[e.type];if(!i){y.push({nodeId:t,type:e.type,reason:he[e.type]??n(`tipo de nó desconhecido`)});continue}try{let n=i(r,e.params,g),a={};for(let[e,t]of Object.entries(n))a[e]=g.bind(t);_.set(t,a)}catch(r){r instanceof D?y.push({nodeId:t,type:e.type,reason:r.message}):b.push(n(`Erro em {type}: {v1}`,{type:e.type,v1:r.message}))}}if(y.length||b.length)return r(b,y);p(`linearToSrgb`);let ne=v(i.id).color??{code:`vec3f(0.5, 0.5, 0.5)`,type:`vec3f`},x=Object.keys(z).filter(e=>d.has(e)),S=(e.rng??o())===`pcg`;S&&d.has(`hash22`)&&!d.has(`hash21`)&&x.unshift(`hash21`);let re=e=>S&&le[e]?le[e]:z[e].code;return{wgsl:t([`// Expctral Prism Studio · Base Color do grafo (sem luz), fragment de quad fullscreen`,`struct U { resolution: vec2f, time: f32 };`,`@group(0) @binding(0) var<uniform> u: U;`,``,...x.map(e=>re(e)+`
`),`@fragment`,`fn ${ae}(@builtin(position) fragCoord: vec4f) -> @location(0) vec4f {`,`  // uv do quad com v = 1 no topo, como uma imagem`,`  let uv = vec2f(fragCoord.x / u.resolution.x, 1.0 - fragCoord.y / u.resolution.y);`,...m,`  return vec4f(prism_linear_to_srgb(${O(ne,`vec3f`)}), 1.0);`,`}`,``].join(`
`)),animated:h,errors:[],unsupported:[]}}var _e=`@vertex
fn vs_main(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  let p = array(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  return vec4f(p[i], 0.0, 1.0);
}`,ve=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`);function ye(e,n){return t(be(e,n))}function be(e,t){let r=e=>e.replace(/\\/g,`\\\\`).replace(/`/g,"\\`").replace(/\$\{/g,"\\${");return`<!doctype html>
<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- ${n(`Gerado pelo Expctral Prism Studio · projeto {title} · WGSL autocontido (2D)`,{title:ve(JSON.stringify(t.title))})} -->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ve(t.title)} · WGSL</title>
<style>
  html, body { margin: 0; height: 100%; background: ${u.base}; color: ${u.textSecondary}; font: 14px system-ui, sans-serif; }
  canvas { display: block; width: 100vw; height: 100vh; }
  p { padding: 16px; }
</style>
</head>
<body>
<canvas id="prism"></canvas>
<script type="module">
// Base Color do grafo, sem luz. Precisa de WebGPU (Chrome/Edge 113+, Safari 26+).
const FRAGMENT = \`${r(e)}\`
const VERTEX = \`${r(_e)}\`
const ANIMATED = ${t.animated}

const canvas = document.getElementById('prism')
const fail = (msg) => {
  canvas.remove()
  document.body.insertAdjacentHTML('beforeend', '<p></p>')
  document.querySelector('p').textContent = msg
}
const adapter = await navigator.gpu?.requestAdapter()
if (!adapter) {
  fail('Este navegador não tem WebGPU.')
} else {
  const device = await adapter.requestDevice()
  const context = canvas.getContext('webgpu')
  const format = navigator.gpu.getPreferredCanvasFormat()
  context.configure({ device, format, alphaMode: 'opaque' })
  const module = device.createShaderModule({ code: VERTEX + '\\n' + FRAGMENT })
  const pipeline = device.createRenderPipeline({
    layout: 'auto',
    vertex: { module, entryPoint: 'vs_main' },
    fragment: { module, entryPoint: '${ae}', targets: [{ format }] },
    primitive: { topology: 'triangle-list' },
  })
  // struct U { resolution: vec2f, time: f32 } = 12 bytes, alinhado a 16
  const uniforms = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
  const bindGroup = device.createBindGroup({
    layout: pipeline.getBindGroupLayout(0),
    entries: [{ binding: 0, resource: { buffer: uniforms } }],
  })
  const resize = () => {
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * devicePixelRatio))
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * devicePixelRatio))
  }
  const frame = (ms) => {
    resize()
    device.queue.writeBuffer(uniforms, 0, new Float32Array([canvas.width, canvas.height, ms / 1000, 0]))
    const encoder = device.createCommandEncoder()
    const pass = encoder.beginRenderPass({
      colorAttachments: [{ view: context.getCurrentTexture().createView(), loadOp: 'clear', storeOp: 'store' }],
    })
    pass.setPipeline(pipeline)
    pass.setBindGroup(0, bindGroup)
    pass.draw(3)
    pass.end()
    device.queue.submit([encoder.finish()])
    if (ANIMATED) requestAnimationFrame(frame)
  }
  // animado, o laço já redesenha; parado, redesenha ao mudar o tamanho
  if (!ANIMATED) addEventListener('resize', () => requestAnimationFrame(frame))
  requestAnimationFrame(frame)
}
<\/script>
</body>
</html>
`}var Q=m(),xe=[{id:`three`,label:n(`Backend do three`),hint:n(`O shader que o WebGPURenderer gerou para o viewer`)},{id:`wgsl`,label:n(`WGSL autocontido (2D)`),hint:n(`Base Color sem luz, para quad de tela cheia (mesmo do .exp)`)}],Se=[{id:`fragment`,label:n(`Fragment`)},{id:`vertex`,label:n(`Vertex`)}],$=`expctral`;function Ce(e){let t=d.getState().compiled,n=[[t?.material??void 0,`material do grafo`],[t?.vfx?.material,`partículas (VFX Output)`]];for(let[t,r]of n){if(!t)continue;let n=null;if(e.traverse(e=>{!n&&e.material===t&&(n=e)}),n)return{object:n,label:r}}return null}async function we(){let e=h(),{scene:t,camera:r}=te;if(!e||!t||!r)return n(`O viewer 3D ainda não iniciou.`);let i=Ce(t);if(!i)return n(`Nenhum objeto do viewer usa o material do grafo agora (preview isolado de um nó, ou o grafo não compila).`);let{vertexShader:a,fragmentShader:o}=await e.debug.getShaderAsync(t,r,i.object),s=!!e.backend.isWebGPUBackend;return!a||!o?n(`O renderer não devolveu o código deste objeto.`):{lang:s?`WGSL`:`GLSL`,vertex:a,fragment:o,object:i.label}}function Te(){let[e,t]=(0,y.useState)(`three`);return(0,Q.jsxs)(`div`,{className:`shader-panel`,children:[(0,Q.jsx)(`div`,{className:`shader-panel__bar`,children:(0,Q.jsx)(_,{items:xe,value:e,onChange:t,label:n(`Origem do shader`)})}),e===`three`?(0,Q.jsx)(Ee,{}):(0,Q.jsx)(Oe,{})]})}function Ee(){let e=d(e=>e.compiled),[t,r]=(0,y.useState)(`fragment`),[i,a]=(0,y.useState)(null),[o,s]=(0,y.useState)(n(`lendo o shader do viewer…`));(0,y.useEffect)(()=>{let e=!1,t=setTimeout(()=>{we().then(t=>{e||(typeof t==`string`?(a(null),s(t)):(a(t),s(``)))}).catch(t=>!e&&s(n(`erro ao ler o shader: {message}`,{message:t.message})))},150);return()=>{e=!0,clearTimeout(t)}},[e]);let c=i?i[t]:``,l=(0,y.useMemo)(()=>i?re(c,i.lang):[],[i,c]),u=i?.lang===`GLSL`?`glsl`:`wgsl`;return(0,Q.jsxs)(`div`,{className:`shader-panel__body`,children:[(0,Q.jsxs)(`div`,{className:`shader-panel__row`,children:[(0,Q.jsx)(_,{items:Se,value:t,onChange:r,label:n(`Estágio do shader`)}),i&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`span`,{className:`shader-panel__meta`,children:[i.lang,` · `,i.object,` · `,c.split(`
`).length,` `,n(`linhas`)]}),(0,Q.jsx)(v,{size:`sm`,onClick:()=>void navigator.clipboard.writeText(c),children:n(`Copiar`)}),(0,Q.jsxs)(v,{size:`sm`,onClick:()=>g(c,`${$}.${t}.${u}`),children:[n(`Baixar .`),u]})]})]}),o&&(0,Q.jsx)(`p`,{className:`shader-panel__note`,children:o}),(0,Q.jsxs)(`ul`,{className:`shader-panel__limits`,children:[(0,Q.jsx)(`li`,{children:n(`O shader do three depende dos bindings e do layout internos dele: não roda fora do three.`)}),(0,Q.jsx)(`li`,{children:n(`Compute e storage buffers só existem em WGSL.`)}),(0,Q.jsx)(`li`,{children:n(`O GLSL só aparece com ?webgl na URL (ou num navegador sem WebGPU).`)})]}),i&&(0,Q.jsx)(De,{bindings:l}),i&&(0,Q.jsx)(`pre`,{className:`code-fallback shader-panel__code`,children:c})]})}function De({bindings:e}){return e.length?(0,Q.jsxs)(`details`,{className:`shader-panel__bindings`,children:[(0,Q.jsxs)(`summary`,{children:[e.length,` `,n(`binding`),e.length===1?``:`s`,` `,n(`e uniforms (lidos do texto)`)]}),(0,Q.jsx)(`ul`,{children:e.map((e,t)=>(0,Q.jsxs)(`li`,{children:[(0,Q.jsxs)(`code`,{children:[e.group===null?``:n(`@group({group}) `,{group:e.group}),e.binding===null?``:n(`@binding({binding}) `,{binding:e.binding}),e.kind,` `,e.name,`: `,e.type]}),e.fields.length>0&&(0,Q.jsx)(`span`,{className:`shader-panel__fields`,children:e.fields.map(e=>`${e.name}: ${e.type}`).join(` · `)})]},`${e.name}-${t}`))})]}):(0,Q.jsx)(`p`,{className:`shader-panel__note`,children:n(`Nenhum binding reconhecido neste estágio.`)})}function Oe(){let{flat:e}=p(),{wgsl:t,animated:r,errors:a,unsupported:o}=(0,y.useMemo)(()=>ge(e),[e]);return(0,Q.jsxs)(`div`,{className:`shader-panel__body`,children:[(0,Q.jsxs)(`p`,{className:`shader-panel__note`,children:[n(`Base Color do grafo, sem luz, num quad de tela cheia:`),` `,n(`{ resolution, time }`),` `,n(`em @group(0) @binding(0). É o mesmo WGSL do pacote .exp do Registry e roda sem o three.`)]}),t?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`div`,{className:`shader-panel__row`,children:[(0,Q.jsxs)(`span`,{className:`shader-panel__meta`,children:[n(`WGSL ·`),` `,n(r?`animado (lê time)`:`estático`),` · `,t.split(`
`).length,` `,n(`linhas`)]}),(0,Q.jsx)(v,{size:`sm`,onClick:()=>void navigator.clipboard.writeText(t),children:n(`Copiar`)}),(0,Q.jsx)(v,{size:`sm`,onClick:()=>g(t,`${$}.fragment.wgsl`),children:n(`Baixar .wgsl`)}),(0,Q.jsx)(v,{size:`sm`,variant:`primary`,onClick:()=>g(ye(t,{title:$,animated:r}),`${$}-wgsl.html`,`text/html`),title:n(`Um .html sem dependências: cria o device, o pipeline e o quad`),children:n(`Exemplo mínimo .html`)})]}),(0,Q.jsx)(`pre`,{className:`code-fallback shader-panel__code`,children:t})]}):(0,Q.jsxs)(`div`,{className:`shader-panel__refusal`,role:`status`,children:[(0,Q.jsx)(`strong`,{children:n(`Este grafo não sai em WGSL autocontido.`)}),(0,Q.jsxs)(`ul`,{children:[a.map(e=>(0,Q.jsx)(`li`,{children:e},e)),o.map(e=>(0,Q.jsxs)(`li`,{children:[i(e.type)?.label??e.type,` (`,e.nodeId,`): `,e.reason]},e.nodeId))]})]})]})}export{Te as default};