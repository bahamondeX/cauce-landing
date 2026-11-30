<script setup lang="ts">
import CauceLanding from './cauce/CauceLanding.vue'
const route = useRoute()
const lang = computed(() => /^\/en(?:\/|$)/.test(route.path) ? 'en' as const : 'es' as const)
const base = 'https://cauce.oscarbahamonde.com'
const canonical = computed(() => base + (lang.value === 'es' ? '/' : '/en'))
const title = computed(() => lang.value === 'es' ? 'Cauce · Proxy inverso en Rust con YAML' : 'Cauce · Rust reverse proxy with YAML')
const desc = computed(() => lang.value === 'es' ? 'Proxy inverso de código abierto con rutas YAML, HTTP/2, gRPC, WebSockets y TLS. Explora las cifras, ejemplos y el inicio rápido.' : 'An open-source reverse proxy with YAML routing, HTTP/2, gRPC, WebSockets and TLS. Explore benchmark evidence, configuration examples, and the quickstart.')
useHead(() => ({ htmlAttrs: { lang: lang.value }, link: [
  { rel: 'canonical', href: canonical.value },
  { rel: 'alternate', hreflang: 'es', href: base + '/' },
  { rel: 'alternate', hreflang: 'en', href: base + '/en' },
  { rel: 'alternate', hreflang: 'x-default', href: base + '/' },
], meta: [{ name: 'theme-color', content: '#060709' }] }))
useSeoMeta({ title: () => title.value, description: () => desc.value, ogTitle: () => title.value, ogDescription: () => desc.value, ogType: 'website', ogUrl: () => canonical.value, twitterCard: 'summary' })
</script>
<template><CauceLanding :lang="lang" /></template>
