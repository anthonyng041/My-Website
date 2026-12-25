// Rink coordinates are in feet, as in the NHL API: centre ice is (0, 0) and the goal line is x = 89.
export const NET_X = 89
export const VIEW = { x: 25, y: -42.5, width: 75, height: 85 }

// The team's distance + angle logistic regression, with the coefficients published in
// https://github.com/anthonyng041/IFT-6758 (Milestone 2).
const INTERCEPT = -0.791
const PER_FOOT = -0.0344
const PER_DEGREE = -0.0142

export function shotFrom({ x, y }) {
  const dx = NET_X - x
  const distance = Math.hypot(dx, y)
  // 0° is straight in front of the net, and anything above 90° is behind the goal line.
  const angle = (Math.atan2(Math.abs(y), dx) * 180) / Math.PI
  const score = INTERCEPT + PER_FOOT * distance + PER_DEGREE * angle
  return { distance, angle, probability: 1 / (1 + Math.exp(-score)) }
}

const MARGIN = 2.2
const CORNER = 28

/** Keep the puck inside the boards, including the rounded corners. */
export function keepOnIce({ x, y }) {
  const cx = Math.min(100 - MARGIN, Math.max(26 + MARGIN, x))
  const cy = Math.min(42.5 - MARGIN, Math.max(-42.5 + MARGIN, y))
  const cornerX = 100 - CORNER
  const cornerY = Math.sign(cy) * (42.5 - CORNER)
  if (cx <= cornerX || Math.abs(cy) <= 42.5 - CORNER) return { x: cx, y: cy }
  const reach = Math.hypot(cx - cornerX, cy - cornerY)
  const pull = Math.min(1, (CORNER - MARGIN) / reach)
  return { x: cornerX + (cx - cornerX) * pull, y: cornerY + (cy - cornerY) * pull }
}
