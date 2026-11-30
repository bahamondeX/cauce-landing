<script setup lang="ts">
const surface = ref<HTMLCanvasElement>()
let cleanup = () => {}
onMounted(() => {
  const canvas = surface.value
  const host = canvas?.parentElement
  const ctx = canvas?.getContext('2d')
  if (!canvas || !host || !ctx || !('IntersectionObserver' in window)) return
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const pointer = matchMedia('(pointer: fine)')
  let width = 0, height = 0, raf = 0, phase = 0, last = 0, offset = 0, target = 0
  let visible = false
  function stop() { cancelAnimationFrame(raf); raf = 0; last = 0; ctx!.clearRect(0, 0, width, height) }
  function tick(time: number) {
    const dt = last ? Math.min(time - last, 34) : 16
    last = time
    phase += dt
    offset += (target - offset) * 0.045
    ctx!.clearRect(0, 0, width, height)
    const cx = width * .5, cy = height * .53
    for (let i = 0; i < 48; i++) {
      const lane = (i % 12) - 5.5
      const f = (i * .618033 + phase * (.00009 + i % 4 * .000012)) % 1
      const x = f * width
      const distance = Math.abs(x - cx) / cx
      const y = cy + lane * height * (.007 + .060 * distance ** 1.6) + offset * distance
      ctx!.fillStyle = i % 5 ? '#67e8f9' : '#fb9557'
      ctx!.globalAlpha = .27 + .54 * (1 - distance)
      ctx!.fillRect(x, y, i % 4 ? 10 : 17, 2)
    }
    ctx!.globalAlpha = 1
    raf = requestAnimationFrame(tick)
  }
  function reconcile() {
    if (!visible || document.hidden || motion.matches) { stop(); return }
    if (!raf && width && height) raf = requestAnimationFrame(tick)
  }
  const observer = new IntersectionObserver(([entry]) => { visible = Boolean(entry?.isIntersecting); reconcile() })
  observer.observe(host)
  const resize = new ResizeObserver(() => {
    width = host.clientWidth; height = host.clientHeight
    const dpr = Math.min(1.5, devicePixelRatio || 1)
    canvas.width = Math.ceil(width * dpr); canvas.height = Math.ceil(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    reconcile()
  })
  resize.observe(host)
  const move = (event: PointerEvent) => {
    if (pointer.matches && !motion.matches && event.pointerType === 'mouse') {
      target = Math.max(-16, Math.min(16, (event.clientY - host.getBoundingClientRect().top - height / 2) * .1))
    }
  }
  const leave = () => { target = 0 }
  host.addEventListener('pointermove', move, { passive: true })
  host.addEventListener('pointerleave', leave)
  motion.addEventListener('change', reconcile)
  document.addEventListener('visibilitychange', reconcile)
  cleanup = () => {
    stop(); resize.disconnect(); observer.disconnect()
    host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave)
    motion.removeEventListener('change', reconcile); document.removeEventListener('visibilitychange', reconcile)
  }
})
onBeforeUnmount(() => cleanup())
</script>
<template>
  <canvas ref="surface" class="packets" aria-hidden="true" />
</template>
<style scoped>
.packets{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
@media(prefers-reduced-motion:reduce){.packets{display:none}}
</style>
