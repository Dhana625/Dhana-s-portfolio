import { useState } from "react";
import { downloadResumeFile } from "../utils/resume";

export default function Navbar({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e, page, sectionId = null) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a
          href="#home"
          className="logo"
          onClick={(e) => handleNav(e, "home")}
        >
          Dhanashree<span>.</span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ☰
        </button>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a
            href="#home"
            className={activePage === "home" ? "active" : ""}
            onClick={(e) => handleNav(e, "home")}
          >
            Home
          </a>
          <a href="#about" onClick={(e) => handleNav(e, "home", "about")}>
            About
          </a>
          <a href="#skills" onClick={(e) => handleNav(e, "home", "skills")}>
            Skills &amp; Charts
          </a>
          <a
            href="#projects"
            className={activePage === "projects" ? "active" : ""}
            onClick={(e) => handleNav(e, "projects")}
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNav(e, "projects", "contact")}
          >
            Contact
          </a>
          {activePage === "projects" && (
            <a
              href="#resume"
              className="btn btn-sm btn-outline"
              onClick={(e) => {
                e.preventDefault();
                downloadResumeFile();
              }}
            >
              ⬇ Download Resume
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
