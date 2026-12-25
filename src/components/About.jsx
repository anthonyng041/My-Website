import React from 'react'
import { coursework, education, profile } from '../data/profile'
import portrait from '../assets/portrait.jpg'
import mats from '../assets/me2.jpg'

export default function About() {
  return (
    <section className="section split" id="about">
      <h2>About</h2>
      <div className="about">
        <div className="about__text">
          <p>
            I started programming in college, studied computer science at Concordia, and am now
            doing my master’s at Université de Montréal. I work in French and English, and speak
            some Vietnamese.
          </p>
          <p>
            Away from the keyboard I lift and train jiu-jitsu. You can look up my matches
            on <a href={profile.smoothcomp} target="_blank" rel="noopener noreferrer">Smoothcomp</a>.
          </p>
          <h3>Education</h3>
          {education.map((item) => (
            <div className="degree" key={item.degree}>
              <h4>{item.degree}</h4>
              <p>{item.school}</p>
              <p className="meta">{item.dates}</p>
              {item.note && <p className="meta">{item.note}</p>}
            </div>
          ))}
          <p className="meta">Relevant coursework: {coursework}</p>
        </div>
        <div className="about__photos">
          <img src={portrait} width="280" height="350" loading="lazy" alt="Anthony smiling outside Guy-Concordia metro station" />
          <img src={mats} width="370" height="403" loading="lazy" alt="Anthony beside the mats at a jiu-jitsu competition" />
        </div>
      </div>
    </section>
  )
}
