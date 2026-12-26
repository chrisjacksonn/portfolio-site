import React from 'react'
import ProjectCard from './ProjectCard'

// Builds a srcset from a 1200px-wide variant and the full-size file, so phones
// and standard-density screens fetch the smaller one. encodeURI because two
// filenames contain spaces, which would otherwise end the URL inside a srcset.
export const srcSetFor = (small, full, fullWidth) =>
  `${encodeURI(small)} 1200w, ${encodeURI(full)} ${fullWidth}w`

// Detail hero images run close to full width on phones and are capped around
// 900-1100px on desktop. Shared so the hover prefetch picks the same file.
export const detailSizes = '(max-width: 768px) 100vw, min(75vw, 1100px)'

export const projectsData = [
  {
    id: 7,
    title: "Shopify",
    year: "2026",
    timeline: "May 2026 - Aug. 2026",
    jobTitle: "Software Engineering Intern",
    description: "Worked on Shop Campaigns, Shopify's pay-per-sale customer acquisition product.",
    image: "/images/ShopifyBg.webp",
    imageSmall: "/images/ShopifyBg-1200.webp",
    imageWidth: 2000,
    detailImage: "/images/ShopifyLaptop.webp",
    detailImageSmall: "/images/ShopifyLaptop-1200.webp",
    detailImageWidth: 1952,
    detailImageHeight: 1376
  },
  {
    id: 1,
    title: "WAT.ai",
    year: "2026",
    timeline: "Sep. 2025 - May 2026",
    jobTitle: "Machine Learning Engineer",
    description: "Built FORTif.ai, a multimodal AI platform for safer independent living.",
    image: "/images/WataiHero.webp",
    imageSmall: "/images/WataiHero-1200.webp",
    imageWidth: 2000,
    detailImage: "/images/WataiMonitor.webp",
    detailImageSmall: "/images/WataiMonitor-1200.webp",
    detailImageWidth: 2326,
    detailImageHeight: 1592,
    tech: "Python, LLMs, RAG, Gemini, Weaviate, Computer Vision, YOLOv8, SAM3, FastAPI, Twilio"
  },
  {
    id: 5,
    title: "GradePad",
    year: "2025",
    timeline: "Jan. 2025 - Apr. 2025",
    jobTitle: "Personal Project",
    description: "An academic tracker with an AI syllabus parser that manages courses and calculates GPAs.",
    image: "/images/GradePadBg (0.0).webp",
    imageSmall: "/images/GradePadBg-1200.webp",
    imageWidth: 1526,
    detailImage: "/images/GradePadbgPP (3).webp",
    detailImageSmall: "/images/GradePadbgPP-1200.webp",
    detailImageWidth: 2200,
    detailImageHeight: 1815,
    tech: "HTML, CSS, JavaScript, Firebase, Firestore, AI Parsing"
  },
  {
    id: 2,
    title: "QQuote",
    year: "2025",
    timeline: "Jan. - Apr. 2025\nSep. - Dec. 2025",
    jobTitle: "Software Engineering Intern",
    description: "Two internships spanning software engineering and product management.",
    image: "/images/QQuoteBg.webp",
    imageSmall: "/images/QQuoteBg-1200.webp",
    imageWidth: 2000,
    detailImage: "/images/QQuoteLaptop.webp",
    detailImageSmall: "/images/QQuoteLaptop-1200.webp",
    detailImageWidth: 1934,
    detailImageHeight: 1358,
    tech: "PHP, SQL, Postman, Swagger, Figma, Product Management, Power BI, RUM Tracking"
  },
  {
    id: 4,
    title: "Aeon Stellar Commerce",
    year: "2025",
    timeline: "Jun. 2025 - Aug. 2025",
    jobTitle: "Software Engineering Intern",
    description: "Developed subscription paywall system for Canada's first AI-powered dietary marketplace.",
    image: "/images/AeonHero.webp",
    imageSmall: "/images/AeonHero-1200.webp",
    imageWidth: 2000,
    detailImage: "/images/AeonPhones.webp",
    detailImageSmall: "/images/AeonPhones-1200.webp",
    detailImageWidth: 2708,
    detailImageHeight: 1795,
    tech: "React.js, Stripe, Firebase, Figma, API Integration, Payment Systems, Subscription Management, UX Design"
  },
  {
    id: 3,
    title: "Encore Financial Ltd",
    year: "2025",
    timeline: "Jun. 2025 - Nov. 2025",
    jobTitle: "Software Engineering Intern",
    description: "Built an investment research and portfolio platform with AI research tools.",
    image: "/images/EncoreHero.webp",
    imageSmall: "/images/EncoreHero-1200.webp",
    imageWidth: 2000,
    detailImage: "/images/EncoreDesk.webp",
    detailImageSmall: "/images/EncoreDesk-1200.webp",
    detailImageWidth: 2094,
    detailImageHeight: 1392,
    tech: "TypeScript, React, Node.js, AI Integration, PDF Processing, Tailwind CSS"
  }
]

// Custom URL slugs for specific projects
const customSlugs = {
  2: 'qquote', // QQuote (both 2025 terms)
  3: 'encore-financial', // Encore Financial Ltd
  4: 'aeon' // Aeon Stellar Commerce
}

export const slugFor = (project) =>
  customSlugs[project.id] || project.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

const Projects = ({ onProjectClick, onProjectIntent }) => {
  return (
    <section className="projects">
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <ProjectCard key={project.id} project={project} onProjectClick={onProjectClick} onProjectIntent={onProjectIntent} priority={index < 2} />
        ))}
      </div>
    </section>
  )
}

export default Projects
