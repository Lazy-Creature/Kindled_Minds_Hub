import "./Navbar.css";

type Page = "home" | "fee" | "contact" | "course";

interface NavbarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="navbar__brand" onClick={() => onNavigate("home")}>
        <div className="navbar__brand-mark">💡</div>
        <div className="navbar__brand-text">
          <span className="navbar__brand-name">Kindled Minds Lab</span>
          <span className="navbar__brand-tagline">Future Starts Early!</span>
        </div>
      </div>
      <ul className="navbar__links">
        {([
          { key: "home", label: "Home" },
          { key: "course", label: "Courses" },
          { key: "fee", label: "Fee" },
          { key: "contact", label: "Contact" },
        ] as { key: Page; label: string }[]).map(({ key, label }) => (
          <li
            key={key}
            className={`navbar__link${activePage === key ? " navbar__link--active" : ""}`}
            onClick={() => onNavigate(key)}
          >
            {label}
          </li>
        ))}
      </ul>
    </nav>
  );
}
