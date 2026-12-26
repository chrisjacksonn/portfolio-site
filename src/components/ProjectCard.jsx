import React, { useState } from 'react'
import { srcSetFor, detailSizes, slugFor } from './Projects'

const ProjectCard = ({ project, onProjectClick, onProjectIntent, priority }) => {
  const href = `/${slugFor(project)}`
  // Lets the stylesheet stop the placeholder shimmer once the image is in
  const [loaded, setLoaded] = useState(false)

  // A plain click swaps to the project in place. Modified clicks (new tab,
  // new window, download) are left to the browser, which follows the href.
  const handleClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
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
      {/* The title link below is the one keyboards and screen readers use,
          so this duplicate is kept out of the tab order */}
      <a className={`project-image${loaded ? ' is-loaded' : ''}`} href={href} onClick={handleClick} tabIndex={-1} aria-hidden="true">
        <img
          src={project.image}
          srcSet={srcSetFor(project.imageSmall, project.image, project.imageWidth)}
          sizes="(max-width: 768px) 100vw, 50vw"
          alt={project.title}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : 'auto'}
        />
      </a>
      {/* Meta panel only on detail page */}
      <div className="project-info">
        <h3 className="project-title">
          <a href={href} onClick={handleClick} onFocus={warmDetailImage}>{project.title}</a> <span className="year-separator">— {project.year}</span>
        </h3>
        <p className="project-description">
          {project.description}
        </p>
      </div>
    </div>
  )
}

export default ProjectCard
