import { projects } from '../data/projects'
import './IntroSection.css'

function IntroSection() {
  return (
    <section className="intro">
      <h1>
        <span>A place for</span>
        <span>your business</span>
        <span className="intro-highlight">to stand out.</span>
      </h1>

      <div className="intro-bottom">
        <p>
          A website gives your business a place to present its services,
          show its work, and help potential clients understand how to reach you.
        </p>
        <a href="#work">See what I've built</a>
      </div>

      <div className="intro-visual">
        <a className="intro-main-image" href={projects[0].url} target="_blank" rel="noreferrer">
          <img src={projects[0].image} alt="Ivy's Expression website preview" />
        </a>
        <div className="intro-side-images">
          {projects.filter((project) => project.image && project.name !== projects[0].name).slice(0, 2).map((project) => (
            <a key={project.name} href={project.url} target="_blank" rel="noreferrer">
              <img src={project.image} alt={`${project.name} website preview`} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default IntroSection
