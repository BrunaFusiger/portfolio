export type Point = { x: number; y: number }

type Petal = {
  angle: number
  length: number
  halfWidth: number
  bend: number
}

type PinnedPetal = Petal & { pinAt: number }

export type FlowerDot = Point & {
  size: number
  strong: boolean
  appearsAt: number
}

export const FLOWER_HEIGHT = 1.2

const HEAD: Point = { x: 0.5, y: 0.47 }
const DISC_RADIUS = 0.062
const DISC_GAP = 0.014
const PETAL_GAP = 0.009
const VEIN_HALF_WIDTH = 0.0045
const VEIN_END = 0.62
const STEM_HALF_WIDTH = 0.0125
const STEM_SWAY = 0.035
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const SPIRAL_STEP = 0.525
const STEM_SHARE = 0.35

export const PINNED_PETALS: readonly PinnedPetal[] = [
  { angle: 4, length: 0.45, halfWidth: 0.086, bend: 0.12, pinAt: 0.6 },
  { angle: 47, length: 0.46, halfWidth: 0.08, bend: -0.2, pinAt: 0.67 },
  { angle: 95, length: 0.43, halfWidth: 0.088, bend: 0.22, pinAt: 0.62 },
  { angle: 137, length: 0.45, halfWidth: 0.08, bend: 0.1, pinAt: 0.7 },
  { angle: 184, length: 0.41, halfWidth: 0.084, bend: -0.16, pinAt: 0.6 },
  { angle: 228, length: 0.46, halfWidth: 0.082, bend: 0.18, pinAt: 0.66 },
  { angle: 273, length: 0.42, halfWidth: 0.088, bend: -0.12, pinAt: 0.64 },
  { angle: 318, length: 0.46, halfWidth: 0.08, bend: 0.2, pinAt: 0.7 },
]

const BACK_PETALS: readonly Petal[] = [
  { angle: 26, length: 0.36, halfWidth: 0.062, bend: 0.1 },
  { angle: 71, length: 0.34, halfWidth: 0.06, bend: -0.1 },
  { angle: 116, length: 0.36, halfWidth: 0.062, bend: 0.1 },
  { angle: 161, length: 0.33, halfWidth: 0.06, bend: 0.1 },
  { angle: 206, length: 0.35, halfWidth: 0.062, bend: -0.1 },
  { angle: 250, length: 0.34, halfWidth: 0.06, bend: 0.1 },
  { angle: 296, length: 0.36, halfWidth: 0.062, bend: 0.1 },
  { angle: 341, length: 0.34, halfWidth: 0.06, bend: -0.1 },
]

const HEAD_PETALS: readonly Petal[] = [...PINNED_PETALS, ...BACK_PETALS]

const LEAVES: readonly { origin: Point; petal: Petal }[] = [
  { origin: { x: stemX(1.12), y: 1.12 }, petal: { angle: 52, length: 0.27, halfWidth: 0.042, bend: 0.7 } },
  { origin: { x: stemX(1.16), y: 1.16 }, petal: { angle: -58, length: 0.23, halfWidth: 0.038, bend: -0.7 } },
]

function stemX(y: number) {
  return HEAD.x + STEM_SWAY * Math.sin((y - HEAD.y) * 4.4)
}

function petalProfile(along: number) {
  return 1.62 * Math.pow(along, 0.62) * Math.pow(1 - along, 0.72)
}

function petalPosition(point: Point, origin: Point, petal: Petal) {
  const angle = (petal.angle * Math.PI) / 180
  const dx = point.x - origin.x
  const dy = point.y - origin.y
  const distance = dx * Math.sin(angle) - dy * Math.cos(angle)
  const along = distance / petal.length
  if (along <= 0 || along >= 1) return null
  const across = dx * Math.cos(angle) + dy * Math.sin(angle) - petal.bend * distance * distance
  return { along, across: Math.abs(across), halfWidth: petal.halfWidth * petalProfile(along) }
}

function petalDotSize(point: Point, origin: Point, petals: readonly Petal[]) {
  for (const petal of petals) {
    const position = petalPosition(point, origin, petal)
    if (!position || position.across > position.halfWidth + PETAL_GAP) continue
    if (position.across > position.halfWidth) return 0
    if (position.across < VEIN_HALF_WIDTH && position.along < VEIN_END) return 0
    return 0.55 + 0.45 * (position.across / position.halfWidth)
  }
  return 0
}

function headDot(point: Point, distance: number): Pick<FlowerDot, 'size' | 'strong'> | null {
  if (distance < DISC_RADIUS) return { size: 1, strong: true }
  if (distance < DISC_RADIUS + DISC_GAP) return null
  const size = petalDotSize(point, HEAD, HEAD_PETALS)
  return size > 0 ? { size, strong: false } : null
}

function isNearHeadPetal(point: Point) {
  return HEAD_PETALS.some((petal) => {
    const position = petalPosition(point, HEAD, petal)
    return position !== null && position.across < position.halfWidth + PETAL_GAP
  })
}

function greeneryDotSize(point: Point) {
  if (point.y < HEAD.y || isNearHeadPetal(point)) return 0
  if (Math.abs(point.x - stemX(point.y)) < STEM_HALF_WIDTH) return 0.85
  return Math.max(...LEAVES.map(({ origin, petal }) => petalDotSize(point, origin, [petal])))
}

export function buildFlowerDots(spacing: number): FlowerDot[] {
  const dots: FlowerDot[] = []
  const reach = Math.hypot(HEAD.x, FLOWER_HEIGHT - HEAD.y)
  const step = SPIRAL_STEP * spacing

  for (let index = 0; step * Math.sqrt(index) < reach; index += 1) {
    const distance = step * Math.sqrt(index)
    const angle = index * GOLDEN_ANGLE
    const point = { x: HEAD.x + distance * Math.cos(angle), y: HEAD.y + distance * Math.sin(angle) }
    if (point.y > FLOWER_HEIGHT) continue

    const head = headDot(point, distance)
    if (head) {
      dots.push({ ...point, ...head, appearsAt: STEM_SHARE + (1 - STEM_SHARE) * Math.min(distance / 0.46, 1) })
      continue
    }

    const size = greeneryDotSize(point)
    if (size > 0) {
      const climbed = (FLOWER_HEIGHT - point.y) / (FLOWER_HEIGHT - HEAD.y)
      dots.push({ ...point, size, strong: false, appearsAt: STEM_SHARE * climbed })
    }
  }

  return dots
}

export function petalPinPoint(petal: PinnedPetal): Point {
  const angle = (petal.angle * Math.PI) / 180
  const distance = petal.length * petal.pinAt
  const sideways = petal.bend * distance * distance
  return {
    x: HEAD.x + distance * Math.sin(angle) + sideways * Math.cos(angle),
    y: HEAD.y - distance * Math.cos(angle) + sideways * Math.sin(angle),
  }
}
