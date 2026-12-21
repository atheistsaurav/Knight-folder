export default function Navbar() {
  const links = ["Home", "About", "Services", "Portfolio", "Team", "Pricing", "Contact"];

  return (
    <header className="navbar">
      <div className="nav-logo">⚔</div>
      <nav className="nav-links">
        {links.map((label, i) => (
          <a key={label} href={`#${label.toLowerCase()}`} className={i === 0 ? "active" : ""}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}