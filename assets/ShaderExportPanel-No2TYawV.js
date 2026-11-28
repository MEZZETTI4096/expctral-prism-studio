import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{t}from"./react-CZI7_Jkm.js";import{t as n}from"./jsx-runtime-By8HlURe.js";import{a as r}from"./index-DoekKzhg.js";import{at as i,i as a,o,p as s,st as c}from"./registry-BnNKKKMA.js";import{c as l,et as u,l as d,tt as f}from"./graph-CWro-P21.js";import{t as p}from"./rendererSingleton-qfCyLcwD.js";import{c as m,i as h,t as g}from"./segmented-control-Ccq1yctp.js";import{t as _}from"./button-Rl4kpJHR.js";import"./Editor-CqMytYuI.js";var v=e(t(),1),y=e=>e===void 0?null:Number(e);function ee(e){let t=[],n=0,r=``;for(let i of e)i===`<`?n++:i===`>`&&n--,(i===`,`||i===`;`||i===`
`)&&n===0?(t.push(r),r=``):r+=i;t.push(r);let i=[];for(let e of t){let t=/^(?:@\S+\s+)*(\w+)\s*:\s*(.+)$/.exec(e.trim());t&&i.push({name:t[1],type:t[2].trim()})}return i}function te(e){let t=new Map;for(let n of e.matchAll(/struct\s+(\w+)\s*\{([^}]*)\}/g))t.set(n[1],ee(n[2]));let n=[];for(let r of e.matchAll(/((?:@(?:group|binding)\(\s*\d+\s*\)\s*){2})var(?:<\s*([^>]+?)\s*>)?\s+(\w+)\s*:\s*([^;]+);/g)){let e=r[4].trim(),i=r[2]?.split(`,`)[0].trim();n.push({group:y(/@group\(\s*(\d+)/.exec(r[1])?.[1]),binding:y(/@binding\(\s*(\d+)/.exec(r[1])?.[1]),kind:i??(/^texture/.test(e)?`texture`:/^sampler/.test(e)?`sampler`:`handle`),name:r[3],type:e,fields:t.get(e)??[]})}return n}function ne(e){let t=[],n=/(?:layout\s*\(([^)]*)\)\s*)?uniform\s+(\w+)\s*\{([^}]*)\}\s*(\w*)\s*;/g;for(let r of e.matchAll(n)){let e=[];for(let t of r[3].matchAll(/(?:(?:highp|mediump|lowp)\s+)?(\w+)\s+(\w+)(\[[^\]]*\])?\s*;/g))e.push({name:t[2],type:t[1]+(t[3]??``)});t.push({group:null,binding:y(/binding\s*=\s*(\d+)/.exec(r[1]??``)?.[1]),kind:`block`,name:r[4]||r[2],type:r[2],fields:e})}for(let r of e.replace(n,``).matchAll(/(?:layout\s*\(([^)]*)\)\s*)?uniform\s+(?:(?:highp|mediump|lowp)\s+)?(\w+)\s+(\w+)(\[[^\]]*\])?\s*;/g))t.push({group:null,binding:y(/binding\s*=\s*(\d+)/.exec(r[1]??``)?.[1]),kind:`uniform`,name:r[3],type:r[2]+(r[4]??``),fields:[]});return t}function re(e,t){return t===`WGSL`?te(e):ne(e)}var b={f32:1,vec2f:2,vec3f:3,vec4f:4},ie=[`f32`,`f32`,`vec2f`,`vec3f`,`vec4f`],x=`fs_main`;function S(e){let t=Number(e);if(!Number.isFinite(t))throw new T(`parâmetro numérico inválido (NaN/infinito)`);let n=String(t);return/[.eE]/.test(n)?n:`${n}.0`}var C=e=>({code:S(e),type:`f32`});function ae(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function w(e){let t=String(e).trim(),n=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);if(!n)throw new T(`cor "${t}" fora do formato #rrggbb`);let r=n[1].length===3?[...n[1]].map(e=>e+e).join(``):n[1];return{code:`vec3f(${[0,2,4].map(e=>ae(parseInt(r.slice(e,e+2),16)/255)).map(S).join(`, `)})`,type:`vec3f`}}var T=class extends Error{};function E(e,t){let n=b[e.type],r=b[t];return n===r?e.code:n>r?r===1?`(${e.code}).x`:`(${e.code}).${`xyz`.slice(0,r)}`:r===4&&n>1?`vec4f(${E(e,`vec3f`)}, 1.0)`:n===2?`vec3f(${e.code}, 0.0)`:`${t}(${e.code})`}function oe(...e){return ie[Math.max(...e.map(e=>b[e.type]))]}var D=(e,t,n)=>{let r=oe(t,n);return{code:`(${E(t,r)} ${e} ${E(n,r)})`,type:r}},O=(e,t)=>D(`+`,e,t),k=(e,t)=>D(`-`,e,t),A=(e,t)=>D(`*`,e,t),j=(e,t)=>D(`/`,e,t);function M(e,...t){let n=oe(...t);return{code:`${e}(${t.map(e=>E(e,n)).join(`, `)})`,type:n}}var N=(e,t)=>({code:`${e}(${t.code})`,type:t.type}),P=(e,t)=>({code:`(${e.code}).${t}`,type:`f32`}),F=e=>({code:E(e,`vec3f`),type:`vec3f`}),se=S(Math.PI*2),I=`vec3f(0.2126, 0.7152, 0.0722)`,L={hash21:{code:`fn prism_hash21(p: vec2f) -> f32 {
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
  return max(mix(vec3f(dot(c, ${I})), c, vec3f(adjustment)), vec3f(0.0));
}`},hue:{code:`fn prism_hue(c: vec3f, adjustment: f32) -> vec3f {
  let k = vec3f(0.57735, 0.57735, 0.57735);
  let cosAngle = cos(adjustment);
  return max(c * cosAngle + (cross(k, c) * sin(adjustment) + k * (dot(k, c) * (1.0 - cosAngle))), vec3f(0.0));
}`},linearToSrgb:{code:`fn prism_linear_to_srgb(linear: vec3f) -> vec3f {
  let c = clamp(linear, vec3f(0.0), vec3f(1.0));
  return select(1.055 * pow(c, vec3f(1.0 / 2.4)) - 0.055, c * 12.92, c <= vec3f(0.0031308));
}`}},ce={code:`uv`,type:`vec2f`},R=`Domínio 3D (Posição) depende da malha, que o quad 2D não tem`,z=e=>e.domain===`3D (Posição)`;function B(e){let t=e.uv??ce;if(t.type!==`vec2f`)throw new T(`a entrada UV/Coord precisa vir de um UV ou Mapping (vetor 2D)`);return t}var V=e=>{let t=Math.max(1,Math.min(8,Number(e)));return Number.isFinite(t)?Math.ceil(t):1},H=(e,t)=>({code:`vec2f(${S(e)}, ${S(t)})`,type:`vec2f`}),U=e=>Math.max(1,Math.floor(Number(e)+.5));function W(e,t,n){if(t.tile===!0){n.helper(`worleyTile`);let r=U(t.scale);return{code:`prism_worley_f1_tile(${A(B(e),C(r)).code}, ${H(r,r).code})`,type:`f32`}}return n.helper(`worley`),{code:`prism_worley_f1(${A(B(e),C(t.scale)).code})`,type:`f32`}}var G=e=>Number(e)*Math.PI/180;function K(e,t,n,r,i,a){let o=j(k(e,C(t)),{code:`(${S(n)} - ${S(t)})`,type:`f32`});return a&&(o=M(`clamp`,o,C(0),C(1))),O(A(o,{code:`(${S(i)} - ${S(r)})`,type:`f32`}),C(r))}var le={value:(e,t)=>({value:C(t.value)}),color:(e,t)=>({color:w(t.color)}),noise:(e,t,n)=>{if(z(t))throw new T(R);let r=Number(t.stretch??1)>0?Number(t.stretch??1):1,i=Number(t.scale)*r;if(t.tile===!0){n.helper(`fbmTile`);let r=H(U(t.scale),U(i));return{value:{code:`prism_fbm_tile(${A(B(e),r).code}, ${r.code}, ${V(t.octaves)})`,type:`f32`}}}return n.helper(`fbm`),{value:{code:`prism_fbm(${A(B(e),r===1?C(t.scale):H(Number(t.scale),i)).code}, ${V(t.octaves)})`,type:`f32`}}},voronoi:(e,t,n)=>{if(z(t))throw new T(R);let r=t.mode??`Distância`;if(r===`Distância`)return{value:W(e,t,n)};let i=t.tile===!0?U(t.scale):0,a=A(B(e),C(i||t.scale));if(r===`Bordas`)return n.helper(`worleyEdge`),{value:{code:`prism_worley_edge(${a.code}, ${H(i,i).code})`,type:`f32`}};n.helper(`worleyCells`);let o=n.bind({code:`prism_worley_cells(${a.code}, ${H(i,i).code})`,type:`vec3f`});return{value:(e=>({code:`(${o.code}).${e}`,type:`f32`}))(`z`)}},cells:(e,t,n)=>{if(z(t))throw new T(R);return{value:j(N(`floor`,A(W(e,t,n),C(t.steps))),C(t.steps))}},checker:(e,t,n)=>{n.helper(`mod`);let r=n.bind(A(A(B(e),C(t.scale)),C(2)));return{value:{code:`sign(prism_mod(floor(${r.code}.x) + floor(${r.code}.y), 2.0))`,type:`f32`}}},gradient:(e,t)=>{let n=B(e);switch(t.type){case`Linear Y`:return{value:P(n,`y`)};case`Radial`:return{value:M(`min`,A({code:`length(${k(n,C(.5)).code})`,type:`f32`},C(2)),C(1))};case`Angular`:return{value:O(j({code:`atan2(${k(P(n,`y`),C(.5)).code}, ${k(P(n,`x`),C(.5)).code})`,type:`f32`},{code:se,type:`f32`}),C(.5))};default:return{value:P(n,`x`)}}},wave:(e,t,n)=>{let r=t.tile===!0;n.helper(r?`fbmTile`:`fbm`);let i=n.bind(B(e));return{value:O(A(N(`sin`,A(A(O(t.axis===`Y`?P(i,`y`):P(i,`x`),A({code:r?`prism_fbm_tile(${A(i,C(4)).code}, vec2f(4.0, 4.0), 3)`:`prism_fbm(${A(i,C(4)).code}, 3)`,type:`f32`},C(t.distort))),C(r?U(t.frequency):t.frequency)),{code:se,type:`f32`})),C(.5)),C(.5))}},brick:(e,t,n)=>{n.helper(`hash21`);let r=C(t.scale),i=C(t.aspect??1),a=n.bind(A(B(e),r)),o=n.bind(N(`floor`,P(a,`y`))),s=n.bind(O(j(P(a,`x`),i),A(o,C(t.offset??.5)))),c=n.bind(N(`fract`,s)),l=n.bind(N(`fract`,P(a,`y`))),u=M(`clamp`,j(k(M(`min`,A(M(`min`,c,k(C(1),c)),i),M(`min`,l,k(C(1),l))),C(t.mortar)),C(Math.max(Number(t.bevel??0),1e-4))),C(0),C(1)),d=C(Number(t.scale)/Number(t.aspect??1)),f=n.bind(A(N(`floor`,j(o,r)),r)),p=n.bind(k(N(`floor`,s),A(f,C(t.offset??.5))));return{value:u,id:{code:`prism_hash21(vec2f(${k(p,A(N(`floor`,j(p,d)),d)).code}, ${k(o,f).code}))`,type:`f32`}}},dots:(e,t)=>{let n=k(N(`fract`,A(B(e),C(t.scale))),C(.5)),r=Number(t.radius);return{value:M(`smoothstep`,C(r),C(r-.03),{code:`length(${n.code})`,type:`f32`})}},mix:(e,t)=>({color:M(`mix`,e.a??w(`#000000`),e.b??w(`#ffffff`),e.fac??C(t.fac))}),blend:(e,t,n)=>{let r=n.bind(F(e.a??w(`#000000`))),i=n.bind(F(e.b??w(`#ffffff`))),a={code:`vec3f(1.0)`,type:`vec3f`},o=e=>k(a,A(e,A(k(a,r),k(a,i)))),s={Multiply:()=>A(r,i),Add:()=>O(r,i),Subtract:()=>k(r,i),Screen:()=>o(C(1)),Overlay:()=>M(`mix`,A(A(r,i),C(2)),o(C(2)),M(`step`,{code:`vec3f(0.5)`,type:`vec3f`},r)),Darken:()=>M(`min`,r,i),Lighten:()=>M(`max`,r,i),Difference:()=>N(`abs`,k(r,i)),Divide:()=>j(r,M(`max`,i,{code:`vec3f(0.0001)`,type:`vec3f`}))},c=C(t.opacity??1);return{color:M(`mix`,r,(s[String(t.mode)]??(()=>i))(),e.mask?A(c,e.mask):c)}},colorRamp:(e,t)=>{let n=M(`smoothstep`,C(t.posA),C(t.posB),e.fac??C(.5));return{color:M(`mix`,w(t.colorA),w(t.colorB),n)}},gradientMap:(e,t)=>{let n={code:`dot(${F(e.in??w(`#808080`)).code}, ${I})`,type:`f32`};return{color:M(`mix`,w(t.colorA),w(t.colorB),n)}},gradientMap4:(e,t,n)=>{let r=n.bind({code:`dot(${F(e.in??w(`#808080`)).code}, ${I})`,type:`f32`}),i=Number(t.posC??.33),a=Math.max(Number(t.posD??.66),i+.001),o=(e,t)=>M(`clamp`,j(k(r,C(e)),C(t)),C(0),C(1));return{color:M(`mix`,M(`mix`,M(`mix`,w(t.colorA),w(t.colorC),o(0,i)),w(t.colorD),o(i,a-i)),w(t.colorB),o(a,Math.max(1-a,.001)))}},heightBlend:(e,t,n)=>{let r=e.heightA??C(.5),i=e.heightB??C(.5),a=C(Math.max(1-Number(t.contrast??.9),1e-4)),o=n.bind(M(`clamp`,O(j(k(O(i,C(t.offset??0)),r),a),C(.5)),C(0),C(1)));return{color:M(`mix`,F(e.a??w(`#000000`)),F(e.b??w(`#ffffff`)),o),height:M(`mix`,r,i,o),mask:o}},brightnessContrast:(e,t)=>({color:O(O(A(k(e.in??w(`#808080`),C(.5)),C(t.contrast)),C(.5)),C(t.brightness))}),hsv:(e,t,n)=>(n.helper(`saturation`),n.helper(`hue`),{color:A({code:`prism_hue(prism_saturation(${F(e.in??w(`#808080`)).code}, ${S(t.sat)}), ${S(G(t.hue))})`,type:`vec3f`},C(t.val))}),hueShift:(e,t,n)=>(n.helper(`hue`),{color:{code:`prism_hue(${F(e.in??w(r.emerald)).code}, ${S(G(t.angle))})`,type:`vec3f`}}),posterize:(e,t)=>({color:j(N(`floor`,A(e.in??w(`#808080`),C(t.steps))),C(t.steps))}),luminance:(e,t)=>{let n={code:`dot(${F(e.in??w(`#808080`)).code}, ${I})`,type:`f32`};return{value:t.curve===`Linear`?n:M(`pow`,n,C(1/2.2))}},invert:e=>({color:k(C(1),e.in??w(`#000000`))}),levels:(e,t,n)=>{let r=M(`pow`,K(e.in??w(`#808080`),Number(t.inBlack),Number(t.inWhite),0,1,!0),C(1/Math.max(.001,Number(t.gamma)))),i=n.bind(K(r,0,1,Number(t.outBlack),Number(t.outWhite),!1));return{color:i,value:i.type===`f32`?i:{code:E(i,`f32`),type:`f32`}}},histogramScan:(e,t)=>{let n={code:`dot(${F(e.in??w(`#808080`)).code}, ${I})`,type:`f32`},r=Math.max(1-Number(t.contrast??.5),1e-4);return{value:M(`clamp`,j(k(n,C((1-Number(t.position??.5))*(r+1)-r)),C(r)),C(0),C(1))}},uv:()=>({uv:ce}),mapping:(e,t)=>{let n=G(t.rotate),r=B(e),i=O({code:`(mat2x2f(cos(${S(n)}), sin(${S(n)}), -sin(${S(n)}), cos(${S(n)})) * ${k(r,C(.5)).code})`,type:`vec2f`},C(.5)),a={code:`vec2f(${S(t.offsetX)}, ${S(t.offsetY)})`,type:`vec2f`};return{uv:O(A(i,C(t.scale)),a)}},directionalWarp:(e,t)=>{let n=G(t.angle??0),r=H(Math.cos(n),Math.sin(n));return{uv:O(B(e),A(r,e.amount?A(C(t.intensity),e.amount):C(t.intensity)))}},displacement:(e,t)=>({height:A(k(e.height??C(0),C(t.midlevel)),C(t.scale))}),separateRGB:(e,t,n)=>{let r=n.bind(F(e.in??w(`#000000`)));return{r:{code:`${r.code}.x`,type:`f32`},g:{code:`${r.code}.y`,type:`f32`},b:{code:`${r.code}.z`,type:`f32`}}},combineRGB:(e,t)=>{let n=n=>{let r=e[n]??C(t[n]);if(r.type!==`f32`)throw new T(`a entrada ${n.toUpperCase()} precisa ser um float`);return r.code};return{color:{code:`vec3f(${n(`r`)}, ${n(`g`)}, ${n(`b`)})`,type:`vec3f`}}},math:(e,t)=>{let n=e.a??C(t.a),r=e.b??C(t.b);switch(t.op){case`Add`:return{value:O(n,r)};case`Subtract`:return{value:k(n,r)};case`Power`:return{value:M(`pow`,n,r)};case`Min`:return{value:M(`min`,n,r)};case`Max`:return{value:M(`max`,n,r)};default:return{value:A(n,r)}}},clamp:(e,t)=>({value:M(`clamp`,e.in??C(0),C(t.min),C(t.max))}),remap:(e,t)=>({value:K(e.in??C(0),Number(t.inLow),Number(t.inHigh),Number(t.outLow),Number(t.outHigh),!1)}),step:(e,t)=>({value:M(`step`,C(t.edge),e.in??C(0))}),smoothstep:(e,t)=>({value:M(`smoothstep`,C(t.low),C(t.high),e.in??C(0))}),time:(e,t,n)=>{n.usesTime();let r=A({code:`u.time`,type:`f32`},C(t.speed));switch(t.mode){case`Saw`:return{value:N(`fract`,r)};case`Raw`:return{value:r};default:return{value:O(A(N(`sin`,A(O(r,C(.75)),C(Math.PI*2))),C(.5)),C(.5))}}},reroute:e=>({out:e.in??w(`#000000`)}),expression:(e,t,n)=>{let r;try{r=c(String(t.expr??`0.5 + 0.5 * sin((x + y) * tau * 4)`))}catch(e){throw e instanceof i?Error(`fórmula: ${e.message} (posição ${e.at+1})`,{cause:e}):e}return{value:ue(r,e,n)}},tile:(e,t,n)=>{n.helper(`hash21`);let r=U(t.countX??8),i=U(t.countY??8),a=n.bind(A(B(e),H(r,i))),o=n.bind(N(`floor`,P(a,`y`))),s=k(o,A(C(2),N(`floor`,j(O(o,C(.5)),C(2))))),c=n.bind(O(P(a,`x`),A(s,C(t.offset??0)))),l=n.bind(k({code:`vec2f(fract(${c.code}), fract(${P(a,`y`).code}))`,type:`vec2f`},C(.5))),u=N(`abs`,P(l,`x`)),d=N(`abs`,P(l,`y`)),f=String(t.shape??`Quadrado`),p=A(f===`Círculo`||f===`Mancha`?{code:`length(${l.code})`,type:`f32`}:f===`Losango`?O(u,d):M(`max`,u,d),C(2)),m=C(t.size??.8),h=f===`Mancha`?M(`clamp`,k(C(1),j(p,C(Math.max(Number(t.size??.8),1e-4)))),C(0),C(1)):M(`clamp`,j(k(m,p),C(Math.max(Number(t.softness??.02),1e-4))),C(0),C(1)),g=(e,t)=>k(e,A(C(t),N(`floor`,j(O(e,C(.5)),C(t)))));return{value:h,id:{code:`prism_hash21(vec2f(${g(N(`floor`,c),r).code}, ${g(o,i).code}))`,type:`f32`}}}};function ue(e,t,n){let r=e=>ue(e,t,n),i=e=>({code:E(e,`f32`),type:`f32`}),a=(e,t)=>{let r=n.bind(e),i=n.bind(t);return k(r,A(i,N(`floor`,j(r,i))))};switch(e.k){case`num`:return C(e.v);case`var`:return e.name===`t`?(n.usesTime(),{code:`u.time`,type:`f32`}):e.name===`x`||e.name===`y`?P(B(t),e.name):t[e.name]?i(t[e.name]):C(0);case`neg`:{let t=r(e.a);return{code:`(-${t.code})`,type:t.type}}case`bin`:{let t=r(e.a),n=r(e.b);switch(e.op){case`+`:return O(t,n);case`-`:return k(t,n);case`*`:return A(t,n);case`/`:return j(t,n);case`%`:return a(t,n);case`^`:return M(`pow`,t,n);case`>=`:return M(`step`,n,t);case`<=`:return M(`step`,t,n);case`>`:return k(C(1),M(`step`,t,n));case`<`:return k(C(1),M(`step`,n,t))}break}case`call`:{let t=e.args.map(r);switch(e.fn){case`atan2`:return M(`atan2`,t[0],t[1]);case`round`:return N(`floor`,O(t[0],C(.5)));case`mod`:return a(t[0],t[1]);case`saturate`:return M(`clamp`,t[0],C(0),C(1));case`length`:return{code:`length(vec2f(${E(t[0],`f32`)}, ${E(t[1],`f32`)}))`,type:`f32`};case`hash`:return n.helper(`hash21`),{code:`prism_hash21(vec2f(${E(t[0],`f32`)}, ${E(t[1],`f32`)}))`,type:`f32`};default:return t.length===1?N(e.fn,t[0]):M(e.fn,...t)}}}throw Error(`fórmula: termo desconhecido`)}var q=`depende da malha 3D (posição, normal ou câmera), que o quad 2D não tem`,J=`amostra vizinhos num render target (passo extra que o preview do Registry não tem)`,Y="geometria sai em CPU, e o `.exp` e o preview do Registry são só 2D",X=`depende de entrada ao vivo do app, que o preview do Registry não tem`,Z=`nó de partículas (VFX): o preview do Registry é um fragment 2D`,de={pointer:X,camera:X,viewport:X,objectInfo:X,audioInput:X,primitive:Y,deform:Y,scatter:Y,instanceInfo:`lê o atributo de cada instância, que o quad 2D não tem`,geometryOutput:Y,data:`tabela numa textura: o preview do Registry só recebe resolution e time, sem texturas`,imageTexture:`textura de imagem: o preview do Registry só recebe resolution e time, sem texturas`,position:q,meshMap:q,fresnel:q,spectralDispersion:`depende da normal e da câmera da malha 3D e, na refração, do ambiente da cena`,normalMap:q,bump:q,sobelNormal:J,blur:J,heightAO:J,edgeWear:J,slopeBlur:J,tileSampler:J,particle:Z,emitter:Z,motion:Z,turbulence:Z,vortex:Z,attractor:Z,sizeOverLife:Z,colorOverLife:Z,fade:Z,sprite:Z,[o]:Z};[...Object.keys(le)];function fe(e){let t=(e,t=[])=>({wgsl:null,animated:!1,errors:e,unsupported:t});if(u(e))return t([`O grafo contém um ciclo.`]);let n=e.nodes.find(e=>e.type===s);if(!n)return t([e.nodes.some(e=>e.type===`vfxOutput`)?`Só grafos de material exportam para o Registry: o preview dele é um fragment 2D, sem partículas.`:`Adicione um node Material Output.`]);let r=new Map(e.nodes.map(e=>[e.id,e])),i=new Map;for(let t of e.edges){let e=i.get(t.target)??[];e.push(t),i.set(t.target,e)}let a=new Set,o=(i.get(n.id)??[]).filter(e=>e.targetHandle===`color`).map(e=>e.source);for(;o.length;){let e=o.pop();if(!a.has(e)){a.add(e);for(let t of i.get(e)??[])o.push(t.source)}}let c=new Set,l=e=>{if(!c.has(e)){for(let t of L[e].deps??[])l(t);c.add(e)}},d=[],p=!1,m=0,h={helper:l,bind:e=>{let t=`v${m++}`;return d.push(`  let ${t} = ${e.code};`),{code:t,type:e.type}},usesTime:()=>{p=!0}},g=new Map,_=e=>{let t={};for(let n of i.get(e)??[]){let e=g.get(n.source);e&&(t[n.targetHandle]=e[n.sourceHandle])}return t},v=[],y=[];for(let t of f(e)){if(!a.has(t))continue;let e=r.get(t),n=_(t);if(e.muted){let e=Object.values(n).find(e=>e!==void 0);g.set(t,new Proxy({},{get:()=>e}));continue}let i=le[e.type];if(!i){v.push({nodeId:t,type:e.type,reason:de[e.type]??`tipo de nó desconhecido`});continue}try{let r=i(n,e.params,h),a={};for(let[e,t]of Object.entries(r))a[e]=h.bind(t);g.set(t,a)}catch(n){n instanceof T?v.push({nodeId:t,type:e.type,reason:n.message}):y.push(`Erro em ${e.type}: ${n.message}`)}}if(v.length||y.length)return t(y,v);l(`linearToSrgb`);let ee=_(n.id).color??{code:`vec3f(0.5, 0.5, 0.5)`,type:`vec3f`};return{wgsl:[`// Expctral Prism Studio · Base Color do grafo (sem luz), fragment de quad fullscreen`,`struct U { resolution: vec2f, time: f32 };`,`@group(0) @binding(0) var<uniform> u: U;`,``,...Object.keys(L).filter(e=>c.has(e)).map(e=>L[e].code+`
`),`@fragment`,`fn ${x}(@builtin(position) fragCoord: vec4f) -> @location(0) vec4f {`,`  // uv do quad com v = 1 no topo, como uma imagem`,`  let uv = vec2f(fragCoord.x / u.resolution.x, 1.0 - fragCoord.y / u.resolution.y);`,...d,`  return vec4f(prism_linear_to_srgb(${E(ee,`vec3f`)}), 1.0);`,`}`,``].join(`
`),animated:p,errors:[],unsupported:[]}}var pe=`@vertex
fn vs_main(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  let p = array(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  return vec4f(p[i], 0.0, 1.0);
}`,me=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`);function he(e,t){let n=e=>e.replace(/\\/g,`\\\\`).replace(/`/g,"\\`").replace(/\$\{/g,"\\${");return`<!doctype html>
<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Gerado pelo Expctral Prism Studio · projeto ${me(JSON.stringify(t.title))} · WGSL autocontido (2D) -->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${me(t.title)} · WGSL</title>
<style>
  html, body { margin: 0; height: 100%; background: ${r.base}; color: ${r.textSecondary}; font: 14px system-ui, sans-serif; }
  canvas { display: block; width: 100vw; height: 100vh; }
  p { padding: 16px; }
</style>
</head>
<body>
<canvas id="prism"></canvas>
<script type="module">
// Base Color do grafo, sem luz. Precisa de WebGPU (Chrome/Edge 113+, Safari 26+).
const FRAGMENT = \`${n(e)}\`
const VERTEX = \`${n(pe)}\`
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
    fragment: { module, entryPoint: '${x}', targets: [{ format }] },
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
`}var Q=n(),ge=[{id:`three`,label:`Backend do three`,hint:`O shader que o WebGPURenderer gerou para o viewer`},{id:`wgsl`,label:`WGSL autocontido (2D)`,hint:`Base Color sem luz, para quad de tela cheia (mesmo do .exp)`}],_e=[{id:`fragment`,label:`Fragment`},{id:`vertex`,label:`Vertex`}],$=`expctral`;function ve(e){let t=l.getState().compiled,n=[[t?.material??void 0,`material do grafo`],[t?.vfx?.material,`partículas (VFX Output)`]];for(let[t,r]of n){if(!t)continue;let n=null;if(e.traverse(e=>{!n&&e.material===t&&(n=e)}),n)return{object:n,label:r}}return null}async function ye(){let e=p(),{scene:t,camera:n}=m;if(!e||!t||!n)return`O viewer 3D ainda não iniciou.`;let r=ve(t);if(!r)return`Nenhum objeto do viewer usa o material do grafo agora (preview isolado de um nó, ou o grafo não compila).`;let{vertexShader:i,fragmentShader:a}=await e.debug.getShaderAsync(t,n,r.object),o=!!e.backend.isWebGPUBackend;return!i||!a?`O renderer não devolveu o código deste objeto.`:{lang:o?`WGSL`:`GLSL`,vertex:i,fragment:a,object:r.label}}function be(){let[e,t]=(0,v.useState)(`three`);return(0,Q.jsxs)(`div`,{className:`shader-panel`,children:[(0,Q.jsx)(`div`,{className:`shader-panel__bar`,children:(0,Q.jsx)(g,{items:ge,value:e,onChange:t,label:`Origem do shader`})}),e===`three`?(0,Q.jsx)(xe,{}):(0,Q.jsx)(Ce,{})]})}function xe(){let e=l(e=>e.compiled),[t,n]=(0,v.useState)(`fragment`),[r,i]=(0,v.useState)(null),[a,o]=(0,v.useState)(`lendo o shader do viewer…`);(0,v.useEffect)(()=>{let e=!1,t=setTimeout(()=>{ye().then(t=>{e||(typeof t==`string`?(i(null),o(t)):(i(t),o(``)))}).catch(t=>!e&&o(`erro ao ler o shader: ${t.message}`))},150);return()=>{e=!0,clearTimeout(t)}},[e]);let s=r?r[t]:``,c=(0,v.useMemo)(()=>r?re(s,r.lang):[],[r,s]),u=r?.lang===`GLSL`?`glsl`:`wgsl`;return(0,Q.jsxs)(`div`,{className:`shader-panel__body`,children:[(0,Q.jsxs)(`div`,{className:`shader-panel__row`,children:[(0,Q.jsx)(g,{items:_e,value:t,onChange:n,label:`Estágio do shader`}),r&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`span`,{className:`shader-panel__meta`,children:[r.lang,` · `,r.object,` · `,s.split(`
`).length,` linhas`]}),(0,Q.jsx)(_,{size:`sm`,onClick:()=>void navigator.clipboard.writeText(s),children:`Copiar`}),(0,Q.jsxs)(_,{size:`sm`,onClick:()=>h(s,`${$}.${t}.${u}`),children:[`Baixar .`,u]})]})]}),a&&(0,Q.jsx)(`p`,{className:`shader-panel__note`,children:a}),(0,Q.jsxs)(`ul`,{className:`shader-panel__limits`,children:[(0,Q.jsx)(`li`,{children:`O shader do three depende dos bindings e do layout internos dele: não roda fora do three.`}),(0,Q.jsx)(`li`,{children:`Compute e storage buffers só existem em WGSL.`}),(0,Q.jsx)(`li`,{children:`O GLSL só aparece com ?webgl na URL (ou num navegador sem WebGPU).`})]}),r&&(0,Q.jsx)(Se,{bindings:c}),r&&(0,Q.jsx)(`pre`,{className:`code-fallback shader-panel__code`,children:s})]})}function Se({bindings:e}){return e.length?(0,Q.jsxs)(`details`,{className:`shader-panel__bindings`,children:[(0,Q.jsxs)(`summary`,{children:[e.length,` binding`,e.length===1?``:`s`,` e uniforms (lidos do texto)`]}),(0,Q.jsx)(`ul`,{children:e.map((e,t)=>(0,Q.jsxs)(`li`,{children:[(0,Q.jsxs)(`code`,{children:[e.group===null?``:`@group(${e.group}) `,e.binding===null?``:`@binding(${e.binding}) `,e.kind,` `,e.name,`: `,e.type]}),e.fields.length>0&&(0,Q.jsx)(`span`,{className:`shader-panel__fields`,children:e.fields.map(e=>`${e.name}: ${e.type}`).join(` · `)})]},`${e.name}-${t}`))})]}):(0,Q.jsx)(`p`,{className:`shader-panel__note`,children:`Nenhum binding reconhecido neste estágio.`})}function Ce(){let{flat:e}=d(),{wgsl:t,animated:n,errors:r,unsupported:i}=(0,v.useMemo)(()=>fe(e),[e]);return(0,Q.jsxs)(`div`,{className:`shader-panel__body`,children:[(0,Q.jsxs)(`p`,{className:`shader-panel__note`,children:[`Base Color do grafo, sem luz, num quad de tela cheia: `,`{ resolution, time }`,` em @group(0) @binding(0). É o mesmo WGSL do pacote .exp do Registry e roda sem o three.`]}),t?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`div`,{className:`shader-panel__row`,children:[(0,Q.jsxs)(`span`,{className:`shader-panel__meta`,children:[`WGSL · `,n?`animado (lê time)`:`estático`,` · `,t.split(`
`).length,` linhas`]}),(0,Q.jsx)(_,{size:`sm`,onClick:()=>void navigator.clipboard.writeText(t),children:`Copiar`}),(0,Q.jsx)(_,{size:`sm`,onClick:()=>h(t,`${$}.fragment.wgsl`),children:`Baixar .wgsl`}),(0,Q.jsx)(_,{size:`sm`,variant:`primary`,onClick:()=>h(he(t,{title:$,animated:n}),`${$}-wgsl.html`,`text/html`),title:`Um .html sem dependências: cria o device, o pipeline e o quad`,children:`Exemplo mínimo .html`})]}),(0,Q.jsx)(`pre`,{className:`code-fallback shader-panel__code`,children:t})]}):(0,Q.jsxs)(`div`,{className:`shader-panel__refusal`,role:`status`,children:[(0,Q.jsx)(`strong`,{children:`Este grafo não sai em WGSL autocontido.`}),(0,Q.jsxs)(`ul`,{children:[r.map(e=>(0,Q.jsx)(`li`,{children:e},e)),i.map(e=>(0,Q.jsxs)(`li`,{children:[a(e.type)?.label??e.type,` (`,e.nodeId,`): `,e.reason]},e.nodeId))]})]})]})}export{be as default};