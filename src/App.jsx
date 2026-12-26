import React, { useState, useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react'
import Header from './components/Header'
import Projects, { projectsData } from './components/Projects'

// The project pages are most of the app's own code and are only needed after
// a click or a deep link, so they load as a separate chunk
const loadProjectDetail = () => import('./components/ProjectDetail')
const ProjectDetail = lazy(loadProjectDetail)

// Custom URL slugs for specific projects
const customSlugs = {
  2: 'qquote', // QQuote (both 2025 terms)
  3: 'encore-financial', // Encore Financial Ltd
  4: 'aeon' // Aeon Stellar Commerce
}

const slugFor = (project) =>
  customSlugs[project.id] || project.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

// The project a deep link points at, if any
const projectFromPath = () => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '')
  if (!path) return null
  // Old links to the two separate QQuote pages land on the merged one
  const normalizedPath = (path === 'qquote1' || path === 'qquote2') ? 'qquote' : path
  return projectsData.find(p => slugFor(p) === normalizedPath) || null
}

function App() {
  // Resolved during the first render so a deep link never flashes the home page
  const [selectedProject, setSelectedProject] = useState(projectFromPath)
  // Home scroll position saved when a project is opened, restored on back
  const savedHomeScroll = useRef(0)
  const pendingHomeScroll = useRef(null)

  // Title for a deep-linked project
  useEffect(() => {
    if (selectedProject) document.title = `Chris Jackson | ${selectedProject.title}`
  }, [])

  // Disable browser scroll restoration
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  // Listen for browser back/forward button clicks
  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state && event.state.project) {
        // Going to a project detail
        setSelectedProject(event.state.project)
        document.title = `Chris Jackson | ${event.state.project.title}`
      } else {
        // Going back to homepage
        pendingHomeScroll.current = savedHomeScroll.current
        setSelectedProject(null)
        document.title = 'Chris Jackson'
      }
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  // Restore home scroll position after returning from a project detail
  useLayoutEffect(() => {
    if (selectedProject === null && pendingHomeScroll.current !== null) {
      const y = pendingHomeScroll.current
      pendingHomeScroll.current = null
      window.scrollTo(0, y)
    }
  }, [selectedProject])

  const handleProjectClick = (project) => {
    // Remember where the user was on the home page
    savedHomeScroll.current = window.scrollY
    setSelectedProject(project)
    const urlSlug = slugFor(project)
    // Push state to browser history so back button works
    window.history.pushState({ project }, '', `/${urlSlug}`)
    // Update browser title
    document.title = `Chris Jackson | ${project.title}`
  }

  const handleBack = () => {
    if (window.history.state && window.history.state.project) {
      // Came here from the home page; going back restores it
      // via the popstate handler, including scroll position
      window.history.back()
    } else {
      // Opened via a direct link, so there's no home entry in history
      window.history.replaceState(null, '', '/')
      pendingHomeScroll.current = 0
      setSelectedProject(null)
      document.title = 'Chris Jackson'
    }
  }

  if (selectedProject) {
    return (
      <Suspense fallback={null}>
        <ProjectDetail project={selectedProject} onBack={handleBack} />
      </Suspense>
    )
  }

  return (
    <div className="app">
      <Header />
      <Projects onProjectClick={handleProjectClick} onProjectIntent={loadProjectDetail} />
    </div>
  )
}

export default App
