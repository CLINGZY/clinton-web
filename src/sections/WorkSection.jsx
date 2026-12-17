import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import './WorkSection.css'

function WorkSection() {
  const [featured, ...remaining] = projects

  return (
    <section className="work-section" id="work">
      <div className="work-heading">
        <h2>Websites in view.</h2>
        <p>Client work and independent concepts, each shaped around the business it represents.</p>
      </div>

      <ProjectCard project={featured} index={0} />

      <div className="project-pair">
        {remaining.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index + 1} />
        ))}
      </div>

      <div className="section-invite">
        <p>Your business could have a website like these.</p>
        <a href="#contact">Tell me about your project</a>
      </div>
    </section>
  )
}

export default WorkSection
