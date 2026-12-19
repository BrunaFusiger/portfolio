import { lidFrame } from '~/utils/gift/giftLid'

const OPEN_MS = 950
const CLOSE_MS = 700
const NUDGE_MS = 900
const FIRST_NUDGE_DELAY_MS = 700
const NUDGE_REST_MS = 3000
const NUDGE_HOP = 7
const NUDGE_SWING_DEGREES = 10

export function useGiftLid(isOpen: Readonly<Ref<boolean>>, isInView: Readonly<Ref<boolean>>) {
  const reducedMotion = useReducedMotion()
  const opening = ref(0)
  const nudge = ref(0)
  const isOpened = computed(() => opening.value === 1)

  const lid = computed(() => {
    const { faces, ribbon, bow, lift, tilt } = lidFrame(opening.value)
    const fading = 1 - nudge.value
    const hop = NUDGE_HOP * fading * Math.abs(Math.sin(2 * Math.PI * nudge.value))
    const swing = NUDGE_SWING_DEGREES * fading * Math.sin(5 * Math.PI * nudge.value)
    return {
      faces,
      ribbon,
      transform: `translate(0 ${-lift - hop}) rotate(${tilt} ${bow.x} ${bow.y})`,
      bowTransform: `translate(${bow.x} ${bow.y}) rotate(${swing})`,
    }
  })

  let frame = 0
  let nudgeTimer: ReturnType<typeof setTimeout> | undefined

  function animate(durationMs: number, onProgress: (elapsed: number) => void, onDone?: () => void) {
    const startedAt = performance.now()
    const step = (now: number) => {
      const elapsed = Math.min(Math.max(now - startedAt, 0), durationMs)
      onProgress(elapsed)
      if (elapsed < durationMs) frame = requestAnimationFrame(step)
      else onDone?.()
    }
    frame = requestAnimationFrame(step)
  }

  function stop() {
    cancelAnimationFrame(frame)
    clearTimeout(nudgeTimer)
    nudge.value = 0
  }

  function moveLid(target: 0 | 1) {
    if (reducedMotion.value) {
      opening.value = target
      return
    }
    const from = opening.value
    const distance = Math.abs(target - from)
    if (!distance) {
      if (!target) scheduleNudge(FIRST_NUDGE_DELAY_MS)
      return
    }
    const duration = (target ? OPEN_MS : CLOSE_MS) * distance
    animate(
      duration,
      (elapsed) => {
        opening.value = elapsed === duration ? target : from + (target - from) * (elapsed / duration)
      },
      () => {
        if (!target) scheduleNudge(NUDGE_REST_MS)
      },
    )
  }

  function scheduleNudge(delay: number) {
    if (!isInView.value || reducedMotion.value) return
    nudgeTimer = setTimeout(() => {
      animate(
        NUDGE_MS,
        (elapsed) => {
          nudge.value = elapsed === NUDGE_MS ? 0 : elapsed / NUDGE_MS
        },
        () => scheduleNudge(NUDGE_REST_MS),
      )
    }, delay)
  }

  onMounted(() => {
    watch(
      [isOpen, isInView, reducedMotion],
      ([open]) => {
        stop()
        moveLid(open ? 1 : 0)
      },
      { immediate: true },
    )
  })

  onBeforeUnmount(stop)

  return { lid, isOpened }
}
