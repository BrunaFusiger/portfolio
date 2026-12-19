import { buildFlowerDots } from '~/utils/flower/flowerShape'
import type { FlowerDot } from '~/utils/flower/flowerShape'

const GROW_MS = 1700
const DOT_FADE_SHARE = 0.18
const BLOOM_AT = 0.75
const MIN_SPACING_PX = 5.5
const SPACING_SHARE = 0.0132
const DOT_RADIUS_SHARE = 0.31
const PETAL_OPACITY = 0.45
const MAX_PIXEL_RATIO = { phone: 1.5, desktop: 2 } as const
const PHONE_QUERY = '(max-width: 767px)'

export function useDottedFlower(canvas: Ref<HTMLCanvasElement | null>) {
  const reducedMotion = useReducedMotion()
  const hasBloomed = ref(false)

  let dots: FlowerDot[] = []
  let spacing = 0
  let width = 0
  let growth = 0
  let frame = 0
  let resizeObserver: ResizeObserver | null = null

  function draw() {
    const target = canvas.value
    const context = target?.getContext('2d')
    if (!target || !context || !width) return
    const scale = target.width
    context.clearRect(0, 0, target.width, target.height)
    context.fillStyle = getComputedStyle(target).color
    const reached = growth * (1 + DOT_FADE_SHARE)
    for (const strong of [false, true]) {
      context.globalAlpha = strong ? 1 : PETAL_OPACITY
      context.beginPath()
      for (const dot of dots) {
        if (dot.strong !== strong) continue
        const grown = Math.min((reached - dot.appearsAt) / DOT_FADE_SHARE, 1)
        if (grown <= 0) continue
        const radius = spacing * DOT_RADIUS_SHARE * dot.size * grown * scale
        context.moveTo(dot.x * scale + radius, dot.y * scale)
        context.arc(dot.x * scale, dot.y * scale, radius, 0, Math.PI * 2)
      }
      context.fill()
    }
  }

  function resize() {
    const target = canvas.value
    if (!target || !target.clientWidth) return
    const cap = window.matchMedia(PHONE_QUERY).matches ? MAX_PIXEL_RATIO.phone : MAX_PIXEL_RATIO.desktop
    const ratio = Math.min(window.devicePixelRatio, cap)
    width = target.clientWidth
    target.width = Math.round(width * ratio)
    target.height = Math.round(target.clientHeight * ratio)
    spacing = Math.max(SPACING_SHARE, MIN_SPACING_PX / width)
    dots = buildFlowerDots(spacing)
    draw()
  }

  function grow() {
    if (growth > 0) return
    if (reducedMotion.value) {
      growth = 1
      hasBloomed.value = true
      draw()
      return
    }
    const startedAt = performance.now()
    const tick = (now: number) => {
      const elapsed = Math.min(Math.max((now - startedAt) / GROW_MS, 0.001), 1)
      growth = 1 - (1 - elapsed) ** 2
      if (growth >= BLOOM_AT) hasBloomed.value = true
      draw()
      if (elapsed < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }

  useIntersectionObserver(
    canvas,
    ([entry]) => {
      if (entry?.isIntersecting) grow()
    },
    { threshold: 0.25 },
  )

  onMounted(() => {
    if (!canvas.value) return
    resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas.value)
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    resizeObserver?.disconnect()
    resizeObserver = null
  })

  return { hasBloomed }
}
