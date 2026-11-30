<script setup lang="ts">
const props = defineProps<{ code: string; filename: string }>()
const lines = computed(() => props.code.split('\n').map(line => {
  const match = /^(\s*(?:- )?)([\w][\w.-]*)(:?)(.*)$/.exec(line)
  return match ? { start: match[1], key: (match[2] ?? '') + (match[3] ?? ''), rest: match[4] } : { start: '', key: '', rest: line }
}))
</script>
<template>
  <div class="block">
    <div class="filename"><i/>{{ filename }}</div>
    <pre tabindex="0" :aria-label="filename"><code><span v-for="(line,i) in lines" :key="i" class="line">{{ line.start }}<b>{{ line.key }}</b>{{ line.rest }}</span></code></pre>
  </div>
</template>
<style scoped>
.block{min-width:0;background:#0d1017;border:1px solid #262d38;border-radius:12px;overflow:hidden}.filename{font:12px/1.4 var(--c-mono);letter-spacing:.04em;padding:13px 16px;background:#121720;color:#dce7f3;border-bottom:1px solid #262d38;display:flex;gap:10px;align-items:center}.filename i{width:7px;height:7px;border-radius:50%;background:#67e8f9}.block pre{font:clamp(.73rem,1.3vw,.9rem)/1.6 var(--c-mono);margin:0;padding:16px;overflow:auto;color:#cbd5e1}.line{display:block;min-height:1lh}.line b{color:#ffaf78;font-weight:500}
</style>
