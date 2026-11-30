<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { article, scenarios, metrics, type Lang } from './landing-data'
const { lang } = defineProps<{ lang: Lang }>()
const ready = ref(false)
onMounted(() => { ready.value = true })
const selected = ref<(typeof scenarios)[number]['id']>('tls100')
const active = computed(() => scenarios.find(s => s.id === selected.value)!)
const es = computed(() => lang === 'es')
function fmt(n: number, digits: number) {
  return new Intl.NumberFormat(es.value ? 'es-PE' : 'en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n)
}
function percent(n: number, b: number) {
  const diff = (n / b - 1) * 100
  return (diff > 0 ? '+' : '−') + fmt(Math.abs(diff), 1) + '%'
}
</script>

<template>
  <section id="benchmarks" class="c-section" aria-labelledby="bench-title">
    <p class="c-eyebrow"><span>01 /</span> BENCHMARK LAB</p>
    <h2 id="bench-title">{{ es ? 'Cuatro métricas. El resultado completo.' : 'Four metrics. The full result.' }}</h2>
    <p class="c-lede">{{ es ? 'Tres ventajas en esta carga TLS. El RSS total favoreció a NGINX.' : 'Three wins in this TLS workload. Total drained RSS favored NGINX.' }}</p>
    <div class="c-switch" role="group" :aria-label="es ? 'Escenario del benchmark' : 'Benchmark scenario'">
      <button v-for="s in scenarios" :key="s.id" type="button" :disabled="!ready" :aria-pressed="s.id === selected" aria-controls="cauce-benchmark-results" @click="selected=s.id">{{ s.id === '10k' && es ? '10k conexiones' : s.name }}</button>
    </div>
    <div id="cauce-benchmark-results" aria-live="polite" class="b-results">
      <template v-if="active.values">
        <div class="b-legend"><span><i/> Cauce <code>3716051</code></span><span><i/> NGINX 1.30.8</span></div>
        <div class="b-grid">
          <article v-for="(m, i) in metrics" :key="m.unit + m.name.en" class="b-card">
            <template v-if="active.values[i]">
              <div class="b-title"><h3>{{ m.name[lang] }}</h3><span :class="((active.values[i]![0] > active.values[i]![1]) === (m.better === 'up')) ? 'advantage' : 'tradeoff'">{{ percent(active.values[i]![0], active.values[i]![1]) }}</span></div>
              <small>{{ m.better === 'up' ? (es ? 'Más es mejor' : 'Higher is better') : (es ? 'Menos es mejor' : 'Lower is better') }}</small>
              <div v-for="(value, j) in active.values[i]" :key="j" class="b-row">
                <div><span>{{ j === 0 ? 'Cauce' : 'NGINX' }}</span><strong>{{ fmt(value,m.digits) }} <small>{{ m.unit }}</small></strong></div>
                <div class="b-track" aria-hidden="true"><i :class="{ nginx: j === 1 }" :style="{ '--value': value / Math.max(...active.values[i]!) }" /></div>
              </div>
            </template>
          </article>
        </div>
      </template>
      <p v-else class="b-empty"><strong>{{ es ? 'Sin comparación publicada' : 'No published comparison' }}</strong><br>{{ es ? 'Este escenario no tiene una medición pareada verificada para mostrar.' : 'There is no verified paired measurement to show for this scenario.' }}</p>
    </div>
    <div class="b-receipt">
      <div><p>{{ es ? 'Colima Linux ARM64 · HTTP/1.1 keep-alive · cuatro GET en vuelo · 1 KiB por respuesta · mediana de cinco pares por carga.' : 'Colima Linux ARM64 · HTTP/1.1 keep-alive · four GETs in flight · 1 KiB per response · median of five pairs per load.' }}</p><p>{{ es ? 'Cauce 3716051 fue una candidata de laboratorio, no el binario publicado. El RSS total no equivale a RssAnon. A 40 TLS, Cauce ganó en p99 solo dos de los cinco pares.' : 'Cauce 3716051 was a lab candidate, not the published binary. Total RSS is distinct from RssAnon. At 40 TLS, Cauce had lower p99 in only two of the five pairs.' }}</p></div>
      <a :href="article">{{ es ? 'Metodología y resultados' : 'Method and results' }} <ArrowUpRight :size="16" aria-hidden="true" /></a>
    </div>
  </section>
</template>

<style scoped>
.b-legend{display:flex;flex-wrap:wrap;gap:12px 24px;margin-block:16px;font:12px var(--c-mono);color:var(--c-muted)}.b-legend span{display:flex;align-items:center;gap:7px}.b-legend i{width:8px;height:8px;background:#f97316;border-radius:2px}.b-legend span+span i{background:#4ad1e3}.b-legend code{font-size:11px}
.b-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.b-card{background:var(--c-panel);border:1px solid var(--c-border);border-radius:12px;padding:clamp(13px,2vw,24px)}
.b-title{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.b-title h3{font-size:clamp(1rem,2.8vw,1.28rem);letter-spacing:-.02em}.b-title span{white-space:nowrap;font:600 .79rem var(--c-mono)}.advantage{color:#85ecc5}.tradeoff{color:#ffbc98}
.b-card small,.b-row{color:var(--c-muted)}.b-row{margin-top:13px;font:12px/1.45 var(--c-mono)}.b-row>div:first-child{display:flex;justify-content:space-between;gap:6px}.b-row strong{color:#e5edf6;font-weight:650}.b-row strong small{font-size:.85em}.b-track{height:5px;background:#222936;border-radius:5px;margin-top:4px;overflow:hidden}.b-track i{display:block;width:100%;height:100%;background:#f97316;transform:scaleX(var(--value));transform-origin:left;transition:transform .45s cubic-bezier(.21,.62,.27,1)}.b-track .nginx{background:#4ad1e3}
.b-empty{padding:30px;border:1px dashed var(--c-border);border-radius:12px;color:var(--c-muted);margin-top:18px}.b-empty strong{color:#f0f4fa}
.b-receipt{display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:space-between;align-items:center;border-top:1px solid var(--c-border);margin-top:24px;padding-top:14px;color:var(--c-muted);font-size:.86rem}.b-receipt a{color:#79e7f2;min-height:44px;display:inline-flex;gap:6px;align-items:center}
@supports(animation-timeline:view()){
@media(prefers-reduced-motion:no-preference){
.b-track{animation:fill-entry linear both;animation-timeline:view();animation-range:entry 0% entry 100%;transform-origin:left}
@keyframes fill-entry{from{transform:scaleX(0)}to{transform:scaleX(1)}}
}}
@media(max-width:540px){.b-grid{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.b-track i{transition:none}}
</style>
