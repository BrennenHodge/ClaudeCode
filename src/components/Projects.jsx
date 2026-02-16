const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce application with product catalog, shopping cart, user authentication, and payment processing. Built with a focus on performance and UX.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    github: '#',
    live: '#',
  },
  {
    title: 'Task Management App',
    description:
      'A collaborative task management tool with real-time updates, drag-and-drop organization, team workspaces, and deadline tracking.',
    tech: ['React', 'Firebase', 'Tailwind CSS'],
    github: '#',
    live: '#',
  },
  {
    title: 'Weather Dashboard',
    description:
      'An interactive weather dashboard that displays current conditions, 7-day forecasts, and historical weather data with beautiful visualizations.',
    tech: ['JavaScript', 'Chart.js', 'OpenWeather API'],
    github: '#',
    live: '#',
  },
  {
    title: 'Developer Blog',
    description:
      'A statically generated blog with markdown support, syntax highlighting, RSS feed, and dark mode. Focused on performance and SEO.',
    tech: ['Next.js', 'MDX', 'Vercel'],
    github: '#',
    live: '#',
  },
]

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2 className="section__title">Things I've Built</h2>
      <div className="projects__grid">
        {projects.map((project, index) => (
          <article key={index} className="project-card">
            <div className="project-card__header">
              <svg className="project-card__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-card__links">
                <a href={project.github} aria-label="GitHub" className="project-card__link">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
                <a href={project.live} aria-label="External link" className="project-card__link">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              </div>
            </div>
            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__description">{project.description}</p>
            <ul className="project-card__tech">
              {project.tech.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
