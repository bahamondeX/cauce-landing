<script setup lang="ts">
import { Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, Copy, Cpu, GitPullRequest, Github, Layers3, LockKeyhole, Terminal, Waves } from 'lucide-vue-next'
import PacketFlow from './PacketFlow.vue'
import BenchmarkExplorer from './BenchmarkExplorer.vue'
import ConfigExplorer from './ConfigExplorer.vue'
import { article, image, registry, release, repo, type Lang } from './landing-data'

const { lang } = defineProps<{ lang: Lang }>()
const ready = ref(false)
onMounted(() => { ready.value = true })
const es = computed(() => lang === 'es')
const commandMode = ref<'docker' | 'source'>('docker')
const status = ref('')
const blocks = [
  { icon:Cpu, kicker:'01 / RUNTIME', heading:{en:'Tokio async runtime',es:'Runtime asíncrono Tokio'}, description:{en:'An event-driven data path with pooled upstream connections and bounded admission. Eligible TLS HTTP/1.1 requests can use the direct transport.',es:'Camino de datos asíncrono con pool de upstreams y límites de admisión. Las peticiones HTTP/1.1 sobre TLS elegibles pueden usar el transporte directo.'}, link:'docs/ARCHITECTURE.md' },
  { icon:LockKeyhole, kicker:'02 / TRANSPORT', heading:{en:'Rustls at the edge',es:'Rustls en el borde'}, description:{en:'TLS 1.2 and 1.3, explicit upstream certificate verification, and mutual TLS in supported configurations.',es:'TLS 1.2 y 1.3, verificación de certificados del upstream y TLS mutuo en configuraciones compatibles.'}, link:'docs/CONFIGURATION.md' },
  { icon:GitPullRequest, kicker:'03 / CONTROL PLANE', heading:{en:'Validated YAML reloads',es:'Recarga con validación'}, description:{en:'Validate a candidate before applying it. Compatible reloads keep the listener and existing streams; an invalid candidate leaves the previous configuration active.',es:'Valida la candidata antes de aplicarla. Las recargas compatibles conservan el listener y los streams existentes. Una candidata inválida deja activa la configuración anterior.'}, link:'docs/CONFIGURATION.md' },
  { icon:Layers3, kicker:'04 / MEMORY', heading:{en:'Explicit memory budgets',es:'Presupuestos de memoria'}, description:{en:'Bound connection pools, requests and headers. Measure drained memory separately from active load. Total drained RSS was higher than NGINX in the published comparison.',es:'Limita las conexiones, peticiones y cabeceras. Mide la memoria tras el drenaje. En la comparación publicada, el RSS total tras drenar fue mayor que el de NGINX.'}, link:'STATUS.md' },
] as const
const docker = [
  { en:'Pull the pinned image',es:'Descarga la imagen fijada',code:image },
  { en:'Mount YAML and run',es:'Monta el YAML y arranca',code:`docker run --rm --name cauce -p 127.0.0.1:8080:8080 \\
  --mount type=bind,src="$PWD/cauce.yaml",dst=/etc/cauce/cauce.yaml,readonly \\
  obahamondev/cauce:v0.10.0 /etc/cauce/cauce.yaml` },
  { en:'Send a request',es:'Envía una petición',code:'curl -fsS http://127.0.0.1:8080/' },
]
const source = [
  { en:'Clone and build',es:'Clona y compila',code:'git clone https://github.com/bahamondeX/cauce.git\ncd cauce\ncargo build --release --locked' },
  { en:'Check the sample config',es:'Valida la configuración de ejemplo',code:'./target/release/cauce check examples/cauce.yaml' },
  { en:'Run the binary',es:'Ejecuta el binario',code:'./target/release/cauce examples/cauce.yaml\n# From a second terminal:\ncurl -fsS http://localhost:8080/' },
]
const steps = computed(() => commandMode.value === 'docker' ? docker : source)
async function copy(command: string, label: string) {
  try { await navigator.clipboard.writeText(command); status.value = label }
  catch { status.value = 'failure' }
}
function spotlight(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const card = event.currentTarget as HTMLElement
  const box = card.getBoundingClientRect()
  card.style.setProperty('--x', (event.clientX - box.left) + 'px')
  card.style.setProperty('--y', (event.clientY - box.top) + 'px')
}
</script>
<template>
  <div class="cauce-landing">
    <a class="c-skip" href="#content">{{ es ? 'Saltar al contenido' : 'Skip to content' }}</a>
    <header class="c-nav">
      <div class="c-wrap">
        <a href="#content" class="c-brand" aria-label="Cauce"><Waves :size="24" aria-hidden="true" /> CAUCE<span>.</span></a>
        <nav :aria-label="es ? 'Navegación de Cauce' : 'Cauce navigation'">
          <a href="#benchmarks">Benchmarks</a><a href="#config">Config</a><a href="#architecture">{{ es ? 'Arquitectura' : 'Architecture' }}</a><a href="#docs">Docs</a>
        </nav>
        <div class="c-nav-end"><NuxtLink :to="lang === 'es' ? '/en' : '/'" :hreflang="lang === 'es' ? 'en' : 'es'">{{ es ? 'EN' : 'ES' }}</NuxtLink><a :href="repo" class="c-gh"><Github :size="16" aria-hidden="true" /><span>GitHub</span><span class="c-sr"> bahamondeX/cauce</span></a></div>
      </div>
    </header>
    <main id="content" tabindex="-1">
      <section class="c-hero">
        <div class="c-wrap c-hero-grid">
          <div class="c-hero-copy">
            <p class="c-eyebrow"><span class="pulse-dot"/> {{ release }} <span>/</span> APACHE-2.0 <span>/</span> LINUX ARM64 + AMD64</p>
            <h1>{{ es ? 'Proxy en Rust.' : 'Reverse proxy.' }}<br><em>{{ es ? 'Rutas en YAML.' : 'Rust engine.' }}</em></h1>
            <p class="c-hero-lede">{{ es ? 'Sirve APIs, gRPC y conexiones de larga duración desde tu propia infraestructura.' : 'Versioned YAML for APIs, gRPC, and long-lived connections. Run it on your own infrastructure.' }}</p>
            <p class="c-hero-note">{{ es ? 'Compatibilidad con NGINX en desarrollo. Las cifras publicadas corresponden a cargas TLS acotadas.' : 'NGINX compatibility is in development. Published results cover a specific TLS workload.' }}</p>
            <div class="c-install"><Terminal :size="18" aria-hidden="true" /><code>{{ image }}</code><button type="button" :disabled="!ready" :aria-label="es ? 'Copiar comando Docker' : 'Copy Docker command'" @click="copy(image,'hero')"><Check v-if="status === 'hero'" :size="16" aria-hidden="true" /><Copy v-else :size="16" aria-hidden="true" /></button></div>
            <div class="c-actions"><a class="c-primary" href="#docs">{{ es ? 'Inicio rápido' : 'Quickstart' }} <ArrowRight :size="16" aria-hidden="true" /></a><a class="c-secondary" href="#benchmarks">{{ es ? 'Ver benchmarks' : 'See benchmarks' }} <ArrowDown :size="16" aria-hidden="true" /></a></div>
          </div>
          <div class="c-visual" aria-hidden="true">
            <PacketFlow />
            <svg viewBox="0 0 560 420" preserveAspectRatio="none" class="c-seed">
              <defs>
                <linearGradient id="cauce-beam" x2="1" y2="0" gradientUnits="objectBoundingBox"><stop stop-color="#06b6d4" stop-opacity=".09"/><stop offset=".51" stop-color="#70f6ff" stop-opacity=".7"/><stop offset="1" stop-color="#06b6d4" stop-opacity=".08"/></linearGradient>
                <linearGradient id="cauce-gate"><stop stop-color="#2c1b12"/><stop offset="1" stop-color="#101d27"/></linearGradient>
                <pattern id="cauce-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 H 0 V 28" fill="none" stroke="#273242" stroke-opacity=".75"/></pattern>
              </defs>
              <rect width="560" height="420" fill="url(#cauce-grid)" opacity=".42"/>
              <ellipse cx="280" cy="221" rx="156" ry="105" fill="none" stroke="#253748" stroke-dasharray="2 8"/>
              <path v-for="i in 11" :key="i" :d="`M 0 ${38 + i*29} C 125 ${38+i*29} 170 ${204+i*3} 280 ${204+i*3} S 442 ${38+i*29} 560 ${38+i*29}`" fill="none" stroke="url(#cauce-beam)"/>
              <path d="M 235 194 L 280 166 L 325 194 V 249 L 280 276 L 235 249 Z" fill="url(#cauce-gate)" stroke="#fb8a44" stroke-width="1.6"/>
              <path d="M 235 194 L 280 222 L 325 194 M 280 222 V 276" fill="none" stroke="#f98b40" opacity=".7"/>
              <path d="M 260 200 C 267 192 275 210 282 202 S 296 201 300 195" fill="none" stroke="#ffae76" stroke-width="2" stroke-linecap="round"/>
              <circle cx="280" cy="221" r="4" fill="#fb9350"/>
            </svg>
            <span class="telemetry t1">↳ INGRESS / TLS</span><span class="telemetry t2">UPSTREAM POOL ↗</span><span class="telemetry t3"><i/> DATA PLANE</span>
          </div>
        </div>
      </section>
      <div class="c-protocol"><div class="c-wrap"><span><Activity :size="15" aria-hidden="true" /> DATA PLANE</span><strong>HTTP/1.1</strong><strong>HTTP/2</strong><strong>gRPC</strong><strong>WebSockets</strong><strong>SSE</strong><strong>TLS</strong></div></div>
      <div class="c-wrap">
        <BenchmarkExplorer :lang="lang" />
        <ConfigExplorer :lang="lang" />
        <section id="architecture" class="c-section" aria-labelledby="arch-title">
          <p class="c-eyebrow"><span>03 /</span> ARCHITECTURE</p>
          <h2 id="arch-title">{{ es ? 'El camino de una petición.' : 'The path of a request.' }}</h2>
          <div class="c-bento">
            <article v-for="b in blocks" :key="b.kicker" @pointermove.passive="spotlight">
              <component :is="b.icon" :size="25" aria-hidden="true"/><p class="c-eyebrow">{{ b.kicker }}</p><h3>{{ b.heading[lang] }}</h3><p>{{ b.description[lang] }}</p><a :href="repo + '/blob/main/' + b.link">{{ es ? 'Referencia técnica' : 'Technical reference' }} <ArrowUpRight :size="14" aria-hidden="true" /></a>
            </article>
          </div>
        </section>
        <section id="docs" class="c-section" aria-labelledby="docs-title">
          <p class="c-eyebrow"><span>04 /</span> QUICKSTART</p>
          <h2 id="docs-title">{{ es ? 'Prueba Cauce en local.' : 'Run Cauce locally.' }}</h2>
          <div class="c-switch" role="group" :aria-label="es ? 'Método de instalación' : 'Install method'">
            <button type="button" :disabled="!ready" :aria-pressed="commandMode === 'docker'" @click="commandMode='docker'">Docker</button>
            <button type="button" :disabled="!ready" :aria-pressed="commandMode === 'source'" @click="commandMode='source'">{{ es ? 'Código fuente' : 'Source build' }}</button>
          </div>
          <p class="c-lede" v-if="commandMode === 'docker'">{{ es ? 'Antes de ejecutar: prepara cauce.yaml con un listener en 0.0.0.0:8080 y un upstream accesible desde el contenedor.' : 'Before running: prepare cauce.yaml with a listener on 0.0.0.0:8080 and an upstream reachable from the container.' }}</p>
          <p class="c-lede" v-else>{{ es ? 'Necesitas Rust y Cargo. El YAML de ejemplo espera orígenes en los puertos 8000 y 8001. Inícialos antes de enviar la petición.' : 'You need Rust and Cargo. The sample YAML expects origins on ports 8000 and 8001. Start them before sending a request.' }}</p>
          <ol class="c-terminal">
            <li v-for="(step,i) in steps" :key="step.en"><div><span>0{{ i+1 }}</span><strong>{{ step[lang] }}</strong><button type="button" :disabled="!ready" :aria-label="(es ? 'Copiar: ' : 'Copy: ') + step[lang]" @click="copy(step.code,'step'+i)"><Check v-if="status === 'step'+i" :size="16" aria-hidden="true" /><Copy v-else :size="16" aria-hidden="true" /></button></div><pre tabindex="0" :aria-label="step[lang]"><code>{{ step.code }}</code></pre></li>
          </ol>
          <a class="c-resource" :href="repo + (commandMode === 'docker' ? '#run-the-docker-hub-image' : '#try-it-locally')"><BookOpen :size="17" aria-hidden="true" /> {{ es ? 'Guía completa y requisitos' : 'Full instructions and prerequisites' }} <ArrowUpRight :size="15" aria-hidden="true" /></a>
        </section>
      </div>
      <span class="c-sr" role="status">{{ status === 'failure' ? (es ? 'No se pudo copiar. Selecciona el texto del comando.' : 'Copy failed. Select the command text to copy.') : status ? (es ? 'Comando copiado.' : 'Command copied.') : '' }}</span>
    </main>
    <footer class="c-footer"><div class="c-wrap">
      <div><a :href="'https://oscarbahamonde.com/' + lang + '#projects'"><ArrowLeft :size="15" aria-hidden="true" /> {{ es ? 'Portafolio' : 'Portfolio' }}</a><span>CAUCE · APACHE-2.0</span></div>
      <nav class="links" :aria-label="es ? 'Enlaces del proyecto' : 'Project links'"><a :href="repo">GitHub</a><a :href="registry">Docker Hub</a><a :href="article">Medium</a><a href="/assets/CAUCE-brief.pdf">PDF</a><a :href="repo + '/blob/main/compatibility/nginx-coverage.json'">{{ es ? 'Compatibilidad' : 'Compatibility' }}</a></nav>
    </div></footer>
  </div>
</template>
<style src="./landing.css"></style>
