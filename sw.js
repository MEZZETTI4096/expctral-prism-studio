/* Service worker do Prism Studio (P-116c). Gerado por scripts/pwa/pwa.mjs no build; não edite o dist.
 *
 * - install: guarda a versão inteira do app (PRECACHE) num cache com o nome da versão. Não toma o
 *   controle sozinho: a versão nova fica esperando.
 * - a página avisa "versão nova" e só quando a pessoa pede manda SKIP_WAITING; até lá, a sessão aberta
 *   continua com os arquivos da versão dela (o cache antigo só some quando a nova assume).
 * - fetch: só GET do próprio site. HTML: rede primeiro, cache sem rede. Arquivos com hash: cache
 *   primeiro. O que não está na lista (decoders, .wasm, dicionário de idioma) entra no cache no 1º uso.
 *   Pedidos a outros sites (Dra. Ada, Registry, nó Data) nunca passam por aqui.
 */
const VERSION = '9107d72c0437'
const BASE = '/expctral-prism-studio/'
const PRECACHE = ["apple-touch-icon.png","assets/Docs-CetUYPZ0.js","assets/Docs-SbWvatI5.css","assets/EXRExporter-C84BIbQf.js","assets/Editor-CJtasgrg.css","assets/Editor-D7b1vBML.js","assets/FBXLoader-L6k3w5Q0.js","assets/GenerateGraphReview-CEPzeW2c.js","assets/KTX2Exporter-CIk4k4xC.js","assets/PromptToTexture-CqoJYYqt.js","assets/ShaderExportPanel-Chw1r0KK.js","assets/ada-fallback-Czc7Mxvn.js","assets/ada-tools-CuN1IiUK.js","assets/ai-graph-D0Ev2UqP.js","assets/badge-BfasPHMK.js","assets/boot-CPs6rHkw.js","assets/boot-CTdJ6R2o.css","assets/button-BWstQMdu.js","assets/dist-CSaP2J_J.js","assets/exp-Cz0Jx27d.js","assets/favicon-CEfh43lx.svg","assets/fflate.module-B9Eu44aG.js","assets/fflate.module-BksSVF1K.js","assets/gemini-byok-DXcZoRSg.js","assets/graph-D5OxaRw_.js","assets/i18n-BaP3Ddlc.js","assets/icon-YpDezGmE.js","assets/index-DTFUn7k1.js","assets/jsx-runtime-By8HlURe.js","assets/ktx-parse.module-Cf-SQBgt.js","assets/mesh-maps-BH4_GUKb.js","assets/mesh-maps.worker-CI6afP4Q.js","assets/orbit-code-BJ4Onr2O.js","assets/paint-controller-BG9buSSj.js","assets/paint-layer-Dj-a3qTj.js","assets/panels-DiRXzSSa.css","assets/presets-BOPkulqb.js","assets/presets-D8EUlrzt.js","assets/prompt-to-texture-CiMjrFRW.js","assets/react-CZI7_Jkm.js","assets/react-dom-cJyBB_A4.js","assets/registry-BgTVLbKH.js","assets/registry-DdQ0DzKA.js","assets/rendererSingleton-qfCyLcwD.js","assets/reticles-DQpTkbdv.js","assets/rolldown-runtime-QTnfLwEv.js","assets/scene-colors-BhVOptPk.js","assets/segmented-control-GUx4pPJq.js","assets/tech-grid-DvZjL4CP.js","assets/three.core-BZvQH57C.js","assets/tileable-BcYfSr12.js","assets/types-DNdRSl-6.js","assets/ui-rUS5FsoG.js","assets/web-LW3bSXdI.js","fonts/LICENCAS.md","fonts/dm-mono-8711f938c3.woff2","fonts/dm-mono-9964608a84.woff2","fonts/dm-mono-a52e19ebe0.woff2","fonts/dm-mono-e1896b13b2.woff2","fonts/exo-2-4a259dde31.woff2","fonts/exo-2-66138a5f49.woff2","fonts/exo-2-a3b66800e9.woff2","fonts/exo-2-b47f37d678.woff2","fonts/exo-2-d9b823830a.woff2","fonts/satoshi-353a7fbfb4.woff2","fonts/satoshi-50dca57f0b.woff2","fonts/satoshi-af02a72246.woff2","fonts/switzer-7393d1abac.woff2","fonts/switzer-ddd9595560.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","manifest.webmanifest"]
const SHELL = `prism-${VERSION}`
const RUNTIME = `prism-rt-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE.map((p) => BASE + p))))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith('prism-') && key !== SHELL && key !== RUNTIME) await caches.delete(key)
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return
  if (req.mode === 'navigate') {
    // rede primeiro: online, sempre o HTML atual; sem rede, o desta versão (o app resolve a rota)
    event.respondWith(fetch(req).catch(() => caches.match(BASE + 'index.html', { cacheName: SHELL })))
    return
  }
  event.respondWith(
    (async () => {
      const hit = await caches.match(req)
      if (hit) return hit
      const res = await fetch(req)
      if (res.ok && res.type === 'basic') (await caches.open(RUNTIME)).put(req, res.clone())
      return res
    })(),
  )
})
