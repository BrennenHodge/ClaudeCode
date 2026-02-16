const skillCategories = [
  {
    title: 'Frontend',
    skills: ['JavaScript', 'TypeScript', 'React', 'HTML & CSS', 'Tailwind CSS', 'Next.js'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Linux', 'Vite'],
  },
]

function Skills() {
  return (
    <section id="skills" className="skills">
      <h2 className="section__title">Skills & Technologies</h2>
      <div className="skills__grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category">
            <h3 className="skill-category__title">{category.title}</h3>
            <ul className="skill-category__list">
              {category.skills.map((skill, i) => (
                <li key={i} className="skill-category__item">
                  <span className="skill-category__bullet"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
