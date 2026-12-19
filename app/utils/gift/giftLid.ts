type Point = { x: number; y: number }
type LidCorner = 'left' | 'back' | 'right' | 'front' | 'leftBase' | 'rightBase' | 'frontBase'
type LidShape = Record<LidCorner, Point>

const LID_ON_BOX: LidShape = {
  left: { x: 952, y: 500 },
  back: { x: 1066, y: 448 },
  right: { x: 1198, y: 492 },
  front: { x: 1097, y: 553 },
  leftBase: { x: 953, y: 522 },
  rightBase: { x: 1197, y: 514 },
  frontBase: { x: 1097, y: 577 },
}

const LID_BESIDE_BOX: LidShape = {
  left: { x: 1176, y: 537 },
  back: { x: 1209, y: 477 },
  right: { x: 1372, y: 508 },
  front: { x: 1341, y: 576 },
  leftBase: { x: 1175, y: 558 },
  rightBase: { x: 1369, y: 531 },
  frontBase: { x: 1339, y: 598 },
}

const BOW_ON_BOX: Point = { x: 1078, y: 484 }
const BOW_BESIDE_BOX: Point = { x: 1283.5, y: 504 }
const RIBBON_POSITION = 0.28
const LIFT = 120
const TILT_DEGREES = 9

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount
const mixPoints = (from: Point, to: Point, amount: number): Point => ({
  x: mix(from.x, to.x, amount),
  y: mix(from.y, to.y, amount),
})
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const line = (...points: Point[]) => points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('')

export function lidFrame(opening: number) {
  const travel = easeInOut(opening)
  const corner = (name: LidCorner) => mixPoints(LID_ON_BOX[name], LID_BESIDE_BOX[name], travel)
  const left = corner('left')
  const back = corner('back')
  const right = corner('right')
  const front = corner('front')
  const bow = mixPoints(BOW_ON_BOX, BOW_BESIDE_BOX, travel)
  const airborne = Math.sin(Math.PI * opening)

  return {
    faces: [
      `${line(left, front, corner('frontBase'), corner('leftBase'))}Z`,
      `${line(front, right, corner('rightBase'), corner('frontBase'))}Z`,
      `${line(left, back, right, front)}Z`,
    ].join(''),
    ribbon: line(mixPoints(back, left, RIBBON_POSITION), mixPoints(right, front, RIBBON_POSITION)),
    bow,
    lift: LIFT * airborne,
    tilt: TILT_DEGREES * airborne,
  }
}
