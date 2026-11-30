<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import ConfigCode from './ConfigCode.vue'
import { configurations, repo, type Lang } from './landing-data'
const { lang } = defineProps<{ lang: Lang }>()
const ready = ref(false)
onMounted(() => { ready.value = true })
const selected = ref<(typeof configurations)[number]['id']>('tls')
const config = computed(() => configurations.find(c => c.id === selected.value)!)
</script>
<template>
  <section id="config" class="c-section" aria-labelledby="config-title">
    <p class="c-eyebrow"><span>02 /</span> CONFIG</p>
    <h2 id="config-title">{{ lang === 'es' ? 'Las rutas, en YAML.' : 'Routes, in YAML.' }}</h2>
    <p class="c-lede">{{ lang === 'es' ? 'Compara extractos de configuración. La sintaxis cambia y algunas políticas tienen otra semántica.' : 'Compare configuration excerpts. The syntax changes, and some policies behave differently.' }}</p>
    <div class="c-switch" role="group" :aria-label="lang === 'es' ? 'Ejemplo de configuración' : 'Configuration example'">
      <button v-for="c in configurations" :key="c.id" type="button" :disabled="!ready" :aria-pressed="c.id === selected" aria-controls="cauce-config-results" @click="selected=c.id">{{ c.name[lang] }}</button>
    </div>
    <div id="cauce-config-results">
      <div class="c-code-grid"><ConfigCode filename="nginx.conf" :code="config.nginx" /><ConfigCode filename="cauce.yaml" :code="config.yaml" /></div>
      <p class="c-config-note">{{ config.note[lang] }} <a :href="repo + '/blob/main/' + config.docs">{{ lang === 'es' ? 'Ver referencia' : 'View reference' }} <ArrowUpRight :size="14" aria-hidden="true" /></a></p>
    </div>
  </section>
</template>
<style scoped>
.c-code-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:18px}.c-config-note{color:var(--c-muted);font-size:.86rem;margin-top:10px}.c-config-note a{color:#79e7f2;min-height:44px;display:inline-flex;gap:6px;align-items:center}
@media(max-width:680px){.c-code-grid{grid-template-columns:1fr}}
</style>
