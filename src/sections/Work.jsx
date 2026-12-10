import koonHousePreview from '../assets/images/koon-house-preview.webp'
import { forks, projects } from '../data/workProjects.js'
import './Work.css'

function ProjectGrid({ entries }) {
  return (
    <div className="work__grid">
      {entries.map(({ title, description, links }) => (
        <article key={title} className="work__entry card-surface">
          <h3>{title}</h3>
          <p className="work__description text-muted">{description}</p>
          <div className="work__links">
            {links.map(({ label, href }) => (
              <a key={href} className="work__link text-highlight" href={href} aria-label={`${label}: ${title}`}>
                {label}
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}

export default function Work() {
  return (
    <div className="work section-container">
      <section className="work__showcase" aria-labelledby="work-heading">
        <header className="work__header">
          <div>
            <p className="work__label text-mono text-highlight">Work</p>
            <h1 id="work-heading">Projects and research</h1>
          </div>
          <div>
            <p className="work__intro text-muted">
              Web projects, academic research, and repositories from my GitHub.
            </p>
            <div className="work__links">
              <a className="work__link text-highlight" href="https://github.com/adithyadev75?tab=repositories">
                Browse my GitHub repositories
              </a>
            </div>
          </div>
        </header>

        <article className="work__project card-surface" aria-labelledby="koon-house-heading">
          <img
            className="work__preview"
            src={koonHousePreview}
            alt="The Koon House storefront homepage"
            width="1060"
            height="670"
          />
          <div className="work__project-copy">
            <p className="work__label text-mono text-highlight">Storefront</p>
            <h2 id="koon-house-heading">The Koon House</h2>
            <p className="work__description text-muted">
              A website where customers can browse the latest mushroom harvest, explore grow kits, and place an order.
            </p>
            <div className="work__links">
              <a className="work__link text-highlight" href="https://koonhouse.vercel.app/">Visit live site</a>
              <a className="work__link" href="https://github.com/adithyadev75/koonhouse">View source</a>
            </div>
          </div>
        </article>
      </section>

      <section className="work__group work__group--projects" aria-labelledby="more-projects-heading">
        <h2 id="more-projects-heading">More projects</h2>
        <ProjectGrid entries={projects} />
      </section>

      <section className="work__group" aria-labelledby="forked-repositories-heading">
        <h2 id="forked-repositories-heading">Forked repositories</h2>
        <ProjectGrid entries={forks} />
      </section>
    </div>
  )
}
