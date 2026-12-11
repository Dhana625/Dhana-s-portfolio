import { useEffect, useState } from "react";
import InteractiveBarChart from "../components/InteractiveBarChart";
import { downloadResumeFile } from "../utils/resume";

const API_BASE = "";

const SENTIMENT_DATA = [
  { label: "Positive Sentiment", value: 62, colorClass: "fill-emerald" },
  { label: "Neutral Sentiment", value: 23, colorClass: "fill-cyan" },
  { label: "Negative Sentiment", value: 15, colorClass: "fill-pink" },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [items, setItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(true);
  const [itemsError, setItemsError] = useState("");
  const [newItem, setNewItem] = useState({
    title: "",
    description: "",
    category: "Web Development",
  });
  const [addingItem, setAddingItem] = useState(false);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/items`);
        if (!res.ok) {
          throw new Error("Failed to load items from backend.");
        }
        const data = await res.json();
        setItems(data);
        setItemsError("");
      } catch (err) {
        setItemsError(
          err.message === "Failed to fetch"
            ? "Backend server is not running on port 5000."
            : err.message
        );
      } finally {
        setLoadingItems(false);
      }
    };

    fetchItems();
  }, []);

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItem.title.trim()) return;
    setAddingItem(true);
    setItemsError("");

    try {
      const res = await fetch(`${API_BASE}/api/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to add item.");
      }
      setItems((prev) => [data, ...prev]);
      setNewItem({ title: "", description: "", category: "Web Development" });
    } catch (err) {
      setItemsError(err.message);
    } finally {
      setAddingItem(false);
    }
  };

  const handleDeleteItem = async (id) => {
    setItemsError("");
    try {
      const res = await fetch(`${API_BASE}/api/items/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete item.");
      }
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setItemsError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormStatus("Sending message...");

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }
      setFormStatus(data.message);
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setFormStatus(
        err.message === "Failed to fetch"
          ? "Backend server is not running. Start the backend on port 5000 to save messages."
          : err.message
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Projects Section */}
      <section className="section">
        <div className="container">
          <div className="page-header">
            <span className="badge">Portfolio Showcase</span>
            <h1 className="section-title">Featured Projects</h1>
            <p className="section-desc">
              Academic and practical project work completed during my computer
              applications studies.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="filter-bar">
            <button
              className={`filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All Projects
            </button>
            <button
              className={`filter-btn ${filter === "web" ? "active" : ""}`}
              onClick={() => setFilter("web")}
            >
              HTML / CSS / JS
            </button>
          </div>

          {/* Projects + Visualization Grid */}
          <div className="projects-grid">
            <article className="card project-card">
              <div className="project-thumb thumb-1">
                <span>HTML • CSS • JavaScript</span>
              </div>
              <div className="project-body">
                <h3>Sentiment Analysis</h3>
                <p>
                  Built with HTML, CSS, and JavaScript to analyze sentiment from
                  user-uploaded datasets, classifying text entries into
                  sentiment categories to uncover patterns and insights.
                </p>
                <div className="tag-list">
                  <span className="tag">HTML</span>
                  <span className="tag">CSS</span>
                  <span className="tag">JavaScript</span>
                  <span className="tag">Dataset Upload</span>
                </div>
                <div className="project-links">
                  <a href="#contact" className="btn btn-sm btn-primary">
                    Request Project Demo
                  </a>
                </div>
              </div>
            </article>

            <InteractiveBarChart
              title="Sample Sentiment Output"
              subtitle="Example classification breakdown from an uploaded dataset"
              items={SENTIMENT_DATA}
            />
          </div>

          {/* Backend-Connected Project Items */}
          <div style={{ marginTop: "3rem" }}>
            <h2 className="section-title">Project Tracker (SQLite Backend)</h2>
            <p className="section-desc">
              Live items fetched from <code>GET /api/items</code> and persisted in SQLite.
            </p>

            <form
              className="card contact-form"
              onSubmit={handleAddItem}
              style={{ marginBottom: "1.5rem" }}
            >
              <div className="form-group">
                <label htmlFor="item-title">Project / Item Title</label>
                <input
                  type="text"
                  id="item-title"
                  placeholder="e.g., E-Commerce REST API"
                  value={newItem.title}
                  onChange={(e) =>
                    setNewItem({ ...newItem, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="item-category">Category</label>
                <input
                  type="text"
                  id="item-category"
                  placeholder="Web Development"
                  value={newItem.category}
                  onChange={(e) =>
                    setNewItem({ ...newItem, category: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label htmlFor="item-desc">Description</label>
                <input
                  type="text"
                  id="item-desc"
                  placeholder="Short description..."
                  value={newItem.description}
                  onChange={(e) =>
                    setNewItem({ ...newItem, description: e.target.value })
                  }
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                disabled={addingItem}
              >
                {addingItem ? "Adding..." : "Add Item"}
              </button>
            </form>

            {itemsError && (
              <p className="form-status" style={{ color: "#ef4444", marginBottom: "1rem" }}>
                {itemsError}
              </p>
            )}

            {loadingItems ? (
              <p>Loading items from backend...</p>
            ) : (
              <div className="projects-grid">
                {items.map((item) => (
                  <article key={item.id} className="card project-card">
                    <div className="project-body">
                      <span className="tag" style={{ marginBottom: "0.5rem", display: "inline-block" }}>
                        {item.category || "General"}
                      </span>
                      <h3>{item.title}</h3>
                      {item.description && <p>{item.description}</p>}
                      <div className="project-links" style={{ marginTop: "1rem" }}>
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => handleDeleteItem(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-desc">
            Open to internships and entry-level opportunities in Chennai or
            remote. Feel free to reach out!
          </p>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="card">
                <h3>Contact Details</h3>
                <ul className="contact-list">
                  <li>
                    <strong>Name:</strong> <span>Dhanashree N</span>
                  </li>
                  <li>
                    <strong>Email:</strong>{" "}
                    <a href="mailto:ds06022005@gmail.com">
                      ds06022005@gmail.com
                    </a>
                  </li>
                  <li>
                    <strong>Phone:</strong>{" "}
                    <a href="tel:9043717732">+91 9043717732</a>
                  </li>
                  <li>
                    <strong>Location:</strong>{" "}
                    <span>Chennai, Tamil Nadu</span>
                  </li>
                </ul>
                <div style={{ marginTop: "1.25rem" }}>
                  <button
                    type="button"
                    className="btn btn-resume btn-sm"
                    onClick={downloadResumeFile}
                  >
                    ⬇ Download Resume
                  </button>
                </div>
              </div>
            </div>

            <form className="card contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Recruiter / Visitor Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Hi Dhanashree, I'd like to discuss an opportunity..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
              {formStatus && <p className="form-status">{formStatus}</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
