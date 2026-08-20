export default function Skills() {
  const skills = ["HTML", "CSS", "JS", "REACT"];

  return (
    <section className="skills-section" id="skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill} className="skill-item">{skill}</div>
        ))}
      </div>
    </section>
  );
}