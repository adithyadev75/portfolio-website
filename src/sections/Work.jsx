import { useRef } from 'react'
import { completedProjects, ongoingProjects } from '../data/workProjects.js'
import './Work.css'

function ProjectFolder({ project }) {
  const dialogRef = useRef(null)
  const titleId = `work-${project.id}`
  const summaryId = `${titleId}-summary`

  return (
    <li className="work-project" data-project={project.id}>
      <button
        className="work-folder"
        type="button"
        aria-haspopup="dialog"
        aria-label={`Open ${project.name}, ${project.category}`}
        aria-describedby={summaryId}
        onClick={() => dialogRef.current.showModal()}
      >
        <span className="work-folder__tab">{project.category}</span>
        <span className="work-folder__inside" aria-hidden="true">
          {project.preview ? (
            <img className="work-folder__paper" src={project.preview.src} alt="" />
          ) : (
            <span className="work-folder__paper">
              {project.id === 'voteease' && (
                <span className="work-folder__ballot"><span /><span /><span /></span>
              )}
            </span>
          )}
        </span>
        <span className="work-folder__cover">
          <span className="work-folder__copy">
            <span className="work-folder__name">{project.name}</span>
            <span id={summaryId} className="work-folder__summary">{project.summary}</span>
          </span>
          <span className="work-folder__arrow" aria-hidden="true">↗</span>
        </span>
      </button>

      <dialog className="work-dialog" ref={dialogRef} aria-labelledby={titleId}>
        <header className="work-dialog__header">
          <div>
            <p className="work-dialog__category text-mono">{project.category}</p>
            <h2 id={titleId}>{project.name}</h2>
          </div>
          <form method="dialog">
            <button className="work-dialog__close" type="submit" aria-label="Close project">
              <span aria-hidden="true">×</span>
            </button>
          </form>
        </header>

        {project.preview && (
          <img className="work-dialog__preview" src={project.preview.src} alt={project.preview.alt} />
        )}
        {project.status && <p className="work-dialog__status text-mono">{project.status}</p>}
        <p>{project.description ?? project.summary}</p>
        {project.contribution && <p>{project.contribution}</p>}

        {project.technologies?.length > 0 && (
          <ul className="work-dialog__technologies text-mono" aria-label="Technologies" role="list">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}

        {(project.repository || project.demo) && (
          <div className="work-dialog__links">
            {project.repository && (
              <a className="button" href={project.repository} target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.demo && (
              <a className="button" href={project.demo} target="_blank" rel="noopener noreferrer">
                Live demo <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </dialog>
    </li>
  )
}

function ProjectSection({ id, title, projects }) {
  return (
    <section className="work__section" aria-labelledby={id}>
      <h2 id={id} className="work__section-heading">{title}</h2>
      <ul className="work__projects" role="list">
        {projects.map((project) => <ProjectFolder key={project.id} project={project} />)}
      </ul>
    </section>
  )
}

export default function Work() {
  return (
    <section className="work section-container" aria-labelledby="work-heading">
      <h1 id="work-heading" className="work__heading">
        What I’ve been <span className="text-highlight">building</span>
      </h1>
      <ProjectSection id="completed-projects" title="Completed projects" projects={completedProjects} />
      <ProjectSection id="ongoing-projects" title="Ongoing projects" projects={ongoingProjects} />
    </section>
  )
}
