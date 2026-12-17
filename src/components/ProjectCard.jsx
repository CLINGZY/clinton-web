import './ProjectCard.css'

function ProjectCard({ project, index }) {
  return (
    <article className={`project-card${project.image ? '' : ' project-card-no-image'}`}>
      <a className="project-card-image" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} website`}>
        {project.image ? (
          <img src={project.image} alt={`${project.name} website preview`} loading="lazy" />
        ) : (
          <span className="project-card-placeholder" aria-hidden="true">
            <span>{project.name}</span>
            <small>WEBSITE CONCEPT · 0{index + 1}</small>
          </span>
        )}
      </a>
      <div className="project-info">
        <div className="project-description">
          <span className="project-type">{project.type}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
        <a className="project-visit" href={project.url} target="_blank" rel="noopener noreferrer">View live site <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  )
}

export default ProjectCard
