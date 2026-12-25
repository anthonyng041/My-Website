import React from 'react'
import { experience as job } from '../data/profile'

export default function Experience() {
  return (
    <section className="section split" id="experience">
      <h2>Experience</h2>
      <div>
        <h3 className="job__title">{job.role} at {job.company}</h3>
        <p className="meta">{job.team}, {job.place}</p>
        <p className="meta">{job.terms.join(', and ')}</p>
        <p className="job__summary">{job.summary}</p>
        <ul className="points">
          {job.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </div>
    </section>
  )
}
