import React from 'react'
import { braveTheWaves, hfests, mlProjects, nhl } from '../data/projects'
import btwImage from '../assets/BtW.webp'
import hfestsImage from '../assets/HFESTS.png'

const Details = ({ title, items }) => (
  <details className="details">
    <summary>What I did<span className="visually-hidden"> on {title}</span></summary>
    <ul className="points">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  </details>
)

const Foot = ({ project }) => (
  <>
    <p className="stack"><span>Built with</span> {project.stack}</p>
    {project.site && (
      <p>
        <a href={project.site} target="_blank" rel="noopener noreferrer">
          Visit {new URL(project.site).hostname}
        </a>
      </p>
    )}
    {project.link && (
      <p>
        <a href={project.link} target="_blank" rel="noopener noreferrer">
          View code on GitHub<span className="visually-hidden"> for {project.title}</span>
        </a>
      </p>
    )}
  </>
)

const Heading = ({ project }) => (
  <>
    <h4 className="project__title">{project.title}</h4>
    <p className="meta">{project.context}</p>
  </>
)

const goalRates = [
  ['All shots', 10],
  ['Top 5% of shots, as rated by the model', 37],
]

const GoalRates = () => (
  <figure className="rates">
    <figcaption>Share of shots that became goals, 2023–24 regular season</figcaption>
    <dl>
      {goalRates.map(([label, value], i) => (
        <div key={label} className={i ? 'rate rate--model' : 'rate'}>
          <dt>{label}</dt>
          <dd><span className="rate__bar" style={{ '--share': value / 40 }} />{value}%</dd>
        </div>
      ))}
    </dl>
    <p>
      The tuned model’s ROC AUC was 0.767, compared with 0.714 for the best logistic
      regression baseline.
    </p>
  </figure>
)

export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Projects</h2>

      <h3 className="group" id="web">Web applications</h3>
      <article className="feature">
        <div>
          <Heading project={braveTheWaves} />
          <p>{braveTheWaves.summary}</p>
          <p className="outcome">{braveTheWaves.outcome}</p>
          <Details title={braveTheWaves.title} items={braveTheWaves.details} />
          <Foot project={braveTheWaves} />
        </div>
        <img
          className="shot"
          src={btwImage}
          width="1400"
          height="788"
          loading="lazy"
          alt="Brave the Waves home page, with its title in pink balloon lettering over photos of paddlers and volunteers"
        />
      </article>
      <article className="feature feature--small">
        <div>
          <Heading project={hfests} />
          <p>{hfests.summary}</p>
          <Details title={hfests.title} items={hfests.details} />
          <Foot project={hfests} />
        </div>
        <img
          className="shot"
          src={hfestsImage}
          width="512"
          height="278"
          loading="lazy"
          alt="HFESTS home page, with menus for management, records, scheduling and reports"
        />
      </article>

      <h3 className="group" id="ml">Machine learning and data</h3>
      <article className="nhl" id="nhl">
        <div className="feature">
          <div>
            <Heading project={nhl} />
            <p>{nhl.summary}</p>
            <Foot project={nhl} />
          </div>
          <GoalRates />
        </div>
        <div className="nhl__work">
          {nhl.groups.map((group) => (
            <div key={group.heading}>
              <h5>{group.heading}</h5>
              <ul className="points">
                {group.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </article>

      {mlProjects.map((project) => (
        <article className="row" key={project.title}>
          <div>
            <Heading project={project} />
            <p>{project.summary}</p>
            <Details title={project.title} items={project.details} />
            <Foot project={project} />
          </div>
          <ul className="results" aria-label="Results">
            {project.results.map(([value, label]) => (
              <li key={value}><strong>{value}</strong> {label}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  )
}
