import React from 'react'
import { skills } from '../data/profile'

export default function Skills() {
  return (
    <section className="section split" id="skills">
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map(([name, items]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
