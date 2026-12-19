const PAUSE_MS = 300
const HOP_MS = 750
const SETTLE_MS = 220
const BOX_SLOT = { x: -438, y: -184, scale: 0.73 }
const LIFT = 420
const TILT_DEGREES = 14
const SQUASH = 0.1
const CHOCOLATE_BASE = { x: 966, y: 986 }

const clampToUnit = (value: number) => Math.min(Math.max(value, 0), 1)

function chocolateTransform(hop: number, settle: number) {
  const x = BOX_SLOT.x * (1 - hop)
  const y = BOX_SLOT.y * (1 - hop) - LIFT * 4 * hop * (1 - hop)
  const scale = BOX_SLOT.scale + (1 - BOX_SLOT.scale) * hop
  const squash = SQUASH * Math.sin(Math.PI * settle)
  const tilt = TILT_DEGREES * Math.sin(Math.PI * hop)
  return [
    `translate(${x + CHOCOLATE_BASE.x} ${y + CHOCOLATE_BASE.y})`,
    `rotate(${tilt})`,
    `scale(${scale * (1 + squash)} ${scale * (1 - squash)})`,
    `translate(${-CHOCOLATE_BASE.x} ${-CHOCOLATE_BASE.y})`,
  ].join(' ')
}

export function useChocolateHop() {
  const reducedMotion = useReducedMotion()
  const hop = ref(0)
  const settle = ref(0)
  const transform = computed(() => chocolateTransform(hop.value, settle.value))

  let frame = 0
  let startedAt = 0

  function showAt(elapsed: number) {
    hop.value = clampToUnit((elapsed - PAUSE_MS) / HOP_MS)
    settle.value = clampToUnit((elapsed - PAUSE_MS - HOP_MS) / SETTLE_MS)
  }

  function step(now: number) {
    showAt(now - startedAt)
    if (settle.value < 1) frame = requestAnimationFrame(step)
  }

  function leaveBox() {
    if (reducedMotion.value) {
      showAt(Infinity)
      return
    }
    startedAt = performance.now()
    frame = requestAnimationFrame(step)
  }

  onMounted(leaveBox)

  onBeforeUnmount(() => cancelAnimationFrame(frame))

  return { transform }
}
