import React from 'react'
import { srcSetFor, detailSizes } from './Projects'

const ProjectCard = ({ project, onProjectClick, onProjectIntent, priority }) => {
  const handleImageClick = () => {
    onProjectClick(project)
  }

  // Fetch this project's detail image and the project page code once the
  // visitor shows interest, so opening it feels instant without preloading
  // every project up front
  const warmDetailImage = () => {
    if (onProjectIntent) onProjectIntent()
    if (!project.detailImage) return
    const img = new Image()
    img.sizes = detailSizes
    img.srcset = srcSetFor(project.detailImageSmall, project.detailImage, project.detailImageWidth)
    img.src = project.detailImage
  }

  return (
    <div className={`project-card project-${project.id}`} onMouseEnter={warmDetailImage} onTouchStart={warmDetailImage}>
      <div className="project-image" onClick={handleImageClick}>
        <img
          src={project.image}
          srcSet={srcSetFor(project.imageSmall, project.image, project.imageWidth)}
          sizes="(max-width: 768px) 100vw, 50vw"
          alt={project.title}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : 'auto'}
        />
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
