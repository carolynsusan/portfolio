export default function About() {
  return (
    <section className="about-section" id="about">
      <h2>About Me</h2>
      <div className="about-content">
        <figure className="profile-figure">
          <img src="/profilepicture.jpeg" alt="profile pic" height="250" width="200" />
          <figcaption className="figcaption">Carolyn-Web Developer</figcaption>
        </figure>
        <div className="about-text">
          <p>I'm a passionate web developer</p>
        </div>
      </div>
    </section>
  );
}