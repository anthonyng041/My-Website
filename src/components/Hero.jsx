import React from 'react'
import { profile } from '../data/profile'
import { goalCount } from '../data/goals'
import Rink from './Rink'

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__intro">
        <h1>Anthony Nguyen</h1>
        <p className="hero__lead">
          I’m a full stack developer and computer science master’s student in Montréal.
          I build web applications and machine learning models.
        </p>
        <p className="hero__availability">
          Available now for full stack roles, and for data science internships and co-ops
          in Winter, Summer or Fall 2027. Open to relocation.
        </p>
        <div className="actions">
          <a className="button" href={profile.resume} download>Download resume</a>
          <a className="button button--quiet" href="#projects">See projects</a>
        </div>
        <p className="hero__caption">
          Move the puck to see the chance of scoring from there, according to the
          distance-and-angle baseline from <a href="#nhl">my team’s NHL project</a>.
          The dots are {goalCount.toLocaleString('en-CA')} real goals from the <span className="nowrap">2022–23</span> season.
        </p>
      </div>
      <Rink />
    </section>
  )
}
