import React from 'react'
import ProjectCard from './ProjectCard'

export const projectsData = [
  {
    id: 7,
    title: "Shopify",
    year: "2026",
    timeline: "May 2026 - Aug. 2026",
    jobTitle: "Software Engineering Intern",
    description: "Worked on Shop Campaigns, Shopify's pay-per-sale customer acquisition product.",
    image: "/images/ShopifyBg.webp",
    detailImage: "/images/ShopifyLaptop.webp"
  },
  {
    id: 1,
    title: "WAT.ai",
    year: "2026",
    timeline: "Sep. 2025 - May 2026",
    jobTitle: "Machine Learning Engineer",
    description: "Built FORTif.ai, a multimodal AI platform for safer independent living.",
    image: "/images/WataiHero.webp",
    detailImage: "/images/WataiMonitor.webp",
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
    detailImage: "/images/GradePadbgPP (3).webp",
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
    detailImage: "/images/QQuoteLaptop.webp",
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
    detailImage: "/images/AeonPhones.webp",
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
    detailImage: "/images/EncoreDesk.webp",
    tech: "TypeScript, React, Node.js, AI Integration, PDF Processing, Tailwind CSS"
  }
]

const Projects = ({ onProjectClick }) => {
  return (
    <section className="projects">
      <div className="projects-grid">
        {projectsData.map(project => (
          <ProjectCard key={project.id} project={project} onProjectClick={onProjectClick} />
        ))}
      </div>
    </section>
  )
}

export default Projects
