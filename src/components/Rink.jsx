import React, { memo, useEffect, useRef, useState } from 'react'
import { goals } from '../data/goals'
import { NET_X, VIEW, keepOnIce, shotFrom } from './shot'

// Every goal is a zero-length segment with round caps, so thousands of dots are one element.
const goalPath = goals.map(([x, y]) => `M${x} ${y}h0`).join('')

const boards = 'M25 -42.5H72A28 28 0 0 1 100 -14.5V14.5A28 28 0 0 1 72 42.5H25'

const FaceoffCircle = ({ y }) => (
  <g>
    <circle cx="69" cy={y} r="15" />
    <circle cx="69" cy={y} r="1" className="rink__spot" />
    {[-1, 1].map((s) => (
      <path
        key={s}
        d={`M67 ${y + s * 15}v${s * 2}M71 ${y + s * 15}v${s * 2}M65 ${y + s * 0.8}h-4v${s * 3}M73 ${y + s * 0.8}h4v${s * 3}`}
      />
    ))}
  </g>
)

const Ice = memo(function Ice() {
  return (
    <>
      <path className="rink__ice" d={`${boards}Z`} />
      <path className="rink__crease" d="M89 -4H84.5A6 6 0 0 0 84.5 4H89Z" />
      <g className="rink__red">
        <FaceoffCircle y={-22} />
        <FaceoffCircle y={22} />
        <path d="M89 -36.8V36.8M89 -11L100 -14M89 11L100 14" />
      </g>
      <path className="rink__net" d="M89 -3H91.5Q92.6 -3 92.6 -1.8V1.8Q92.6 3 91.5 3H89" />
      <rect className="rink__blue" x="25" y="-42.5" width="1" height="85" />
      <path className="rink__goals" d={goalPath} />
      <path className="rink__boards" d={boards} />
    </>
  )
})

const steps = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }

export default function Rink() {
  const svg = useRef(null)
  const [puck, setPuck] = useState({ x: 70, y: 11 })
  const [spoken, setSpoken] = useState('')
  const shot = shotFrom(puck)
  const percent = Math.round(shot.probability * 100)

  // Announce only once the puck settles, and only after someone has moved it by keyboard.
  const keyed = useRef(false)
  useEffect(() => {
    if (!keyed.current) return
    const id = setTimeout(
      () => setSpoken(`${percent}% chance of scoring from ${Math.round(shot.distance)} feet`),
      400
    )
    return () => clearTimeout(id)
  }, [percent, shot.distance])

  const follow = (e) => {
    const box = svg.current.getBoundingClientRect()
    setPuck(keepOnIce({
      x: VIEW.x + ((e.clientX - box.left) / box.width) * VIEW.width,
      y: VIEW.y + ((e.clientY - box.top) / box.height) * VIEW.height,
    }))
  }

  const onKeyDown = (e) => {
    const step = steps[e.key]
    if (!step) return
    e.preventDefault()
    keyed.current = true
    const size = e.shiftKey ? 8 : 2
    setPuck((p) => keepOnIce({ x: p.x + step[0] * size, y: p.y + step[1] * size }))
  }

  const style = {
    left: `${((puck.x - VIEW.x) / VIEW.width) * 100}%`,
    top: `${((puck.y - VIEW.y) / VIEW.height) * 100}%`,
  }
  const side = [puck.x > 62 && 'readout--left', puck.y < -30 && 'readout--below']

  return (
    <div
      className="rink"
      role="application"
      tabIndex={0}
      aria-label="Shot map. Use the arrow keys to move the puck and hear the chance of scoring."
      onPointerMove={follow}
      onPointerDown={follow}
      onKeyDown={onKeyDown}
    >
      <svg
        ref={svg}
        viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
        aria-hidden="true"
      >
        <Ice />
        <path className="rink__shot" d={`M${puck.x} ${puck.y}L${NET_X} -3V3Z`} />
        <circle className="rink__puck" cx={puck.x} cy={puck.y} r="1.5" />
      </svg>
      <div className={['readout', ...side].filter(Boolean).join(' ')} style={style} aria-hidden="true">
        <strong>{percent}%</strong>
        <span>{Math.round(shot.distance)} ft out</span>
      </div>
      <p className="visually-hidden" aria-live="polite">{spoken}</p>
    </div>
  )
}
