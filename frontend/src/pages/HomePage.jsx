import InteractiveBarChart from "../components/InteractiveBarChart";
import DonutChartCard from "../components/DonutChartCard";

const SOFT_SKILLS = [
  { label: "Teamwork", value: 90, colorClass: "fill-cyan" },
  { label: "Adaptability", value: 85, colorClass: "fill-violet" },
  { label: "Quick Learning", value: 92, colorClass: "fill-emerald" },
];

const ACADEMIC_SCORES = [
  { label: "BCA (2022 – 2025)", value: 70, colorClass: "fill-cyan" },
  { label: "MCA (2025 – 2027)", value: 60, colorClass: "fill-violet" },
];

export default function HomePage({ onNavigate }) {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="badge">Open to Internships &amp; Fresher Roles</span>
            <h1>
              Hi, I&apos;m <span className="accent">Dhanashree N</span>
              <br />
              Final-Year MCA Student &amp; Aspiring Tech Professional
            </h1>
            <p className="subtitle">
              Final-year MCA student based in Chennai, Tamil Nadu, with a
              foundation in Python programming and Digital Marketing. Passionate
              about applying analytical thinking and technology to solve
              real-world problems.
            </p>
            <div className="hero-actions">
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("projects");
                }}
              >
                View My Projects
              </a>
              <a
                href="#contact"
                className="btn btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("projects", "contact");
                }}
              >
                Contact Me
              </a>
            </div>
            <div className="quick-stats">
              <div>
                <strong>MCA</strong>
                <span>2025 – 2027 (60%)</span>
              </div>
              <div>
                <strong>BCA</strong>
                <span>2022 – 2025 (70%)</span>
              </div>
              <div>
                <strong>Chennai</strong>
                <span>Tamil Nadu</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-card">
              <div className="avatar-ring">
                <div className="avatar-placeholder">DN</div>
              </div>
              <h3>Dhanashree N</h3>
              <p>MCA Final Year • Chennai, Tamil Nadu</p>
              <div className="social-pills">
                <a href="mailto:ds06022005@gmail.com" title="Email">
                  Email
                </a>
                <a href="tel:9043717732" title="Phone">
                  Call
                </a>
                <a
                  href="#contact"
                  title="Contact Form"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("projects", "contact");
                  }}
                >
                  Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Education Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About &amp; Education</h2>
          <p className="section-desc">
            My academic journey in computer applications and core areas of
            interest.
          </p>

          <div className="about-grid">
            <div className="card">
              <h3>Who I Am</h3>
              <p>
                I am Dhanashree N, a final-year Master of Computer Applications
                (MCA) student at Meenakshi College for Women, Chennai. I hold a
                Bachelor of Computer Applications (BCA) degree from Shri
                Shankarlal Sundarbai Shasun Jain College for Women.
              </p>
              <p>
                With skills in Python and Digital Marketing, I enjoy working on
                data-driven projects such as sentiment analysis on uploaded
                datasets and am eager to start my career in a growth-oriented
                role.
              </p>
            </div>

            <div className="edu-list">
              <div className="card edu-card">
                <div className="edu-header">
                  <h4>Master of Computer Applications (MCA)</h4>
                  <span className="year-tag">2025 – 2027 (Final Year)</span>
                </div>
                <p className="edu-college">Meenakshi College for Women</p>
                <p className="edu-score">Percentage: 60%</p>
              </div>

              <div className="card edu-card">
                <div className="edu-header">
                  <h4>Bachelor of Computer Applications (BCA)</h4>
                  <span className="year-tag">2022 – 2025</span>
                </div>
                <p className="edu-college">
                  Shri Shankarlal Sundarbai Shasun Jain College for Women
                </p>
                <p className="edu-score">Percentage: 70%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Visual Charts Section */}
      <section id="skills" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Skills &amp; Analytics</h2>
          <p className="section-desc">
            Core competencies and academic performance overview.
          </p>

          <div className="skills-grid">
            <div className="card skill-group">
              <h4>Programming &amp; Web</h4>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">HTML</span>
                <span className="tag">CSS</span>
                <span className="tag">JavaScript</span>
                <span className="tag">Dataset Processing</span>
              </div>
            </div>

            <div className="card skill-group">
              <h4>Domain &amp; Marketing</h4>
              <div className="tag-list">
                <span className="tag">Digital Marketing</span>
              </div>
            </div>

            <div className="card skill-group">
              <h4>Academic Focus</h4>
              <div className="tag-list">
                <span className="tag">Sentiment Analysis</span>
                <span className="tag">Computer Applications</span>
              </div>
            </div>
          </div>

          <div className="charts-grid">
            <InteractiveBarChart
              title="Soft Skills"
              subtitle="Key interpersonal strengths — click any bar to animate"
              items={SOFT_SKILLS}
            />
            <DonutChartCard />
          </div>

          <InteractiveBarChart
            title="Academic Performance"
            subtitle="Percentage comparison across BCA & MCA degrees"
            items={ACADEMIC_SCORES}
            style={{ marginTop: "1.5rem" }}
          />

          <div className="center-cta">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("projects");
              }}
            >
              Next: View Projects &amp; Contact →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
