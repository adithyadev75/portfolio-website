import { Fragment, useEffect, useRef } from 'react'
import { workProjects } from '../data/workProjects.js'
import './Work.css'

function WaveText({ children }) {
  return children.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <span className="work-word" style={{ '--word-index': index }}>{word}</span>
    </Fragment>
  ))
}

function ProjectShowcase({ project, index }) {
  const titleId = `work-${project.id}`

  return (
    <article className="work-project" aria-labelledby={titleId}>
      <div className="work-project__copy">
        <p className="work-project__category text-mono text-highlight">
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')} / </span>{project.category}
        </p>
        <h2 id={titleId}><WaveText>{project.name}</WaveText></h2>
        {project.status && <p className="work-project__status text-mono text-muted">{project.status}</p>}
        <p className="work-project__description text-muted">{project.description}</p>
        {project.contribution && <p className="work-project__contribution">{project.contribution}</p>}
        <ul className="work-project__technologies text-mono text-muted" aria-label="Technologies" role="list">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="work-project__links">
          <a
            className="work__link text-highlight"
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} on GitHub (opens in a new tab)`}
          >
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
          {project.demo && (
            <a className="work__link" href={project.demo} target="_blank" rel="noopener noreferrer">
              Live Demo <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>

      {project.preview ? (
        <div className="work-project__preview">
          <img src={project.preview.src} alt={project.preview.alt} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
        </div>
      ) : (
        <div className="work-project__preview work-project__preview--title" aria-hidden="true">
          <span>{project.name}</span>
        </div>
      )}
    </article>
  )
}

export default function Work() {
  const listRef = useRef(null)

  useEffect(() => {
    if (!window.IntersectionObserver) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue

        entry.target.dataset.revealed = 'true'
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.12 })

    listRef.current.querySelectorAll('.work-project').forEach((project) => observer.observe(project))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="work section-container" aria-labelledby="work-heading">
      <header className="work__header">
        <div>
          <p className="work__label text-mono text-highlight">Selected Work</p>
          <h1 id="work-heading"><WaveText>Things I’ve Built</WaveText></h1>
        </div>
        <p className="work__intro text-muted">
          A collection of projects exploring software development, artificial intelligence, machine learning, and real-world problem-solving.
        </p>
      </header>

      <ol className="work__projects" ref={listRef} role="list">
        {workProjects.map((project, index) => (
          <li key={project.id}><ProjectShowcase project={project} index={index} /></li>
        ))}
      </ol>

      <footer className="work__footer">
        <a className="work__link text-highlight" href="https://github.com/adithyadev75?tab=repositories" target="_blank" rel="noopener noreferrer">
          Explore more on GitHub <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </section>
  )
}
