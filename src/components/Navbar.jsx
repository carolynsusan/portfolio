export default function Navbar({ theme, toggleTheme }) {
  return (
    <header className="site-header">
      <nav className="navbar">
        <div className="logo">KK</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Project</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌞" : "🌙"}
        </button>
      </nav>
    </header>
  );
}