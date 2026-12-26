import React from 'react'

const ProjectCard = ({ project, onProjectClick }) => {
  const handleImageClick = () => {
    onProjectClick(project)
  }

  // Fetch this project's detail image once the visitor shows interest,
  // so opening it feels instant without preloading every project up front
  const warmDetailImage = () => {
    if (!project.detailImage) return
    const img = new Image()
    img.src = project.detailImage
  }

  return (
    <div className={`project-card project-${project.id}`} onMouseEnter={warmDetailImage} onTouchStart={warmDetailImage}>
      <div className="project-image" onClick={handleImageClick}>
        <img src={project.image} alt={project.title} />
      </div>
      {/* Meta panel only on detail page */}
      <div className="project-info">
        <h3 className="project-title">
          {project.title} <span className="year-separator">— {project.year}</span>
        </h3>
        <p className="project-description">
          {project.description}
        </p>
      </div>
    </div>
  )
}

export default ProjectCard
