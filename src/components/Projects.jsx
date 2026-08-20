const projectsData = [
  {
    id: 1,
    title: "Weather App",
    description: "Real time weather dashboard",
    image: "https://cdn-icons-png.flaticon.com/512/7477/7477790.png",
    tags: ["React", "API"],
  },
  {
    id: 2,
    title: "Calculator App",
    description: "Real time calculator dashboard",
    image: "https://cdn.jim-nielsen.com/ios/512/calculator-2017-10-10.png?rf=1024",
    tags: ["React", "API"],
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>
      <div className="project-grid">
        {projectsData.map((project) => (
          <article key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag} </span>
              ))}
            </div>
            <a href="#" className="button">Live Demo</a>{" "}
            <a href="#" className="button">GitHub</a>
          </article>
        ))}
      </div>
    </section>
  );
}