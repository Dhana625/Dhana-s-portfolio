import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [pendingSection, setPendingSection] = useState(null);

  const handleNavigate = (page, sectionId = null) => {
    setActivePage(page);
    if (sectionId) {
      setPendingSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (pendingSection) {
      const el = document.getElementById(pendingSection);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      setPendingSection(null);
    }
  }, [activePage, pendingSection]);

  return (
    <>
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <main>
        {activePage === "home" ? (
          <HomePage onNavigate={handleNavigate} />
        ) : (
          <ProjectsPage />
        )}
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 Dhanashree N. Built for BCA / MCA Fresher Portfolio.</p>
          <div className="footer-links">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("home");
              }}
            >
              Home
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("projects");
              }}
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("projects", "contact");
              }}
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
