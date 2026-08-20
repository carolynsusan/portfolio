export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <p>&copy;<span className="footer-year">{currentYear}</span> Carolyn Build with React</p>
      <nav id="footer">
        <a href="https://github.com/carolynsusan" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/carolyn-premy-a3a66b359/" target="_blank" rel="noreferrer">LinkedIn</a>
      </nav>
    </footer>
  );
}