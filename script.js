// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Download Resume handler (generates and downloads a clean HTML resume)
function downloadResumeFile() {
  const resumeHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Dhanashree N - Resume</title>
<style>
  body { font-family: Arial, sans-serif; max-width: 760px; margin: 40px auto; color: #1e293b; line-height: 1.6; padding: 0 20px; }
  h1 { margin-bottom: 4px; color: #0f172a; }
  .sub { color: #475569; margin-bottom: 20px; }
  h2 { border-bottom: 2px solid #2563eb; padding-bottom: 4px; margin-top: 24px; color: #0f172a; font-size: 18px; }
  ul { padding-left: 20px; }
</style>
</head>
<body>
  <h1>Dhanashree N</h1>
  <div class="sub">Chennai, Tamil Nadu | Email: ds06022005@gmail.com | Phone: +91 9043717732</div>

  <h2>Career Summary</h2>
  <p>Final-year Master of Computer Applications (MCA) student with a BCA foundation, skilled in Python programming and Digital Marketing. Experienced in building dataset-driven sentiment analysis applications.</p>

  <h2>Education</h2>
  <ul>
    <li><strong>Master of Computer Applications (MCA)</strong> — Meenakshi College for Women (2025 – 2027) | 60%</li>
    <li><strong>Bachelor of Computer Applications (BCA)</strong> — Shri Shankarlal Sundarbai Shasun Jain College for Women (2022 – 2025) | 70%</li>
  </ul>

  <h2>Technical &amp; Core Skills</h2>
  <ul>
    <li><strong>Programming &amp; Web:</strong> Python, HTML, CSS, JavaScript, Dataset Processing</li>
    <li><strong>Domain:</strong> Digital Marketing, Sentiment Analysis</li>
  </ul>

  <h2>Project</h2>
  <ul>
    <li><strong>Sentiment Analysis:</strong> Built with HTML, CSS, and JavaScript to analyze sentiment from user-uploaded datasets, classifying text entries into sentiment categories to uncover patterns and insights.</li>
  </ul>
</body>
</html>`;

  const blob = new Blob([resumeHTML], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Dhanashree_N_Resume.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

document.querySelectorAll(".download-resume-trigger").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    downloadResumeFile();
  });
});

// Interactive click-to-run animations for Bar Charts
function animateBarRow(row, readoutEl) {
  const fill = row.querySelector(".bar-fill");
  const valueEl = row.querySelector(".bar-label strong");
  const labelText = row.querySelector(".bar-label span")?.textContent.trim() || "";
  if (!fill || !valueEl) return;

  const target = parseInt(fill.dataset.target || fill.style.width, 10) || 0;
  fill.dataset.target = target;

  // Highlight active row
  const card = row.closest(".chart-card");
  if (card) {
    card.querySelectorAll(".bar-row").forEach((r) => r.classList.remove("is-active"));
  }
  row.classList.add("is-active");

  // Reset to 0 then smoothly run to target
  fill.style.width = "0%";
  void fill.offsetWidth;
  requestAnimationFrame(() => {
    fill.style.width = target + "%";
  });

  // Count-up number animation
  const duration = 650;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const current = Math.round(progress * target);
    valueEl.textContent = current + "%";
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  if (readoutEl) {
    readoutEl.textContent = `Running: ${labelText} — ${target}%`;
  }
}

document.querySelectorAll(".chart-card").forEach((card) => {
  const barRows = card.querySelectorAll(".bar-row");
  if (barRows.length > 0) {
    const readout = document.createElement("div");
    readout.className = "chart-readout";
    readout.textContent = "Click any bar to animate & inspect details";
    card.appendChild(readout);

    barRows.forEach((row) => {
      row.addEventListener("click", () => animateBarRow(row, readout));
    });
  }
});

// Interactive click-to-run animation for Donut Chart
const donutWrap = document.querySelector(".donut-wrap");
if (donutWrap) {
  const svg = donutWrap.querySelector("svg");
  const slices = svg ? Array.from(svg.querySelectorAll("circle")).slice(1) : [];
  const centerText = svg ? svg.querySelector("text") : null;
  const legendItems = Array.from(donutWrap.querySelectorAll(".legend-list li"));
  const donutCard = donutWrap.closest(".chart-card");

  const sliceData = [
    { label: "Python Programming", pct: "45%" },
    { label: "Digital Marketing", pct: "30%" },
    { label: "Sentiment & Data Analysis", pct: "25%" },
  ];

  let readout = null;
  if (donutCard) {
    readout = document.createElement("div");
    readout.className = "chart-readout";
    readout.textContent = "Click any slice or legend item to run animation";
    donutCard.appendChild(readout);
  }

  function runDonut(activeIndex = -1) {
    slices.forEach((circle, idx) => {
      const origOffset = circle.dataset.origOffset ?? circle.getAttribute("stroke-dashoffset") ?? "0";
      circle.dataset.origOffset = origOffset;

      circle.style.opacity = activeIndex === -1 || activeIndex === idx ? "1" : "0.35";
      circle.setAttribute("stroke-width", activeIndex === idx ? "22" : "18");

      // Sweep animation
      circle.style.strokeDashoffset = "327";
      void circle.getBoundingClientRect();
      requestAnimationFrame(() => {
        circle.style.strokeDashoffset = origOffset;
      });
    });

    legendItems.forEach((li, idx) => {
      li.classList.toggle("is-active", idx === activeIndex);
    });

    if (centerText) {
      centerText.textContent = activeIndex >= 0 ? sliceData[activeIndex].pct : "100%";
    }
    if (readout) {
      readout.textContent =
        activeIndex >= 0
          ? `Selected: ${sliceData[activeIndex].label} (${sliceData[activeIndex].pct})`
          : "All Skills Combined: 100%";
    }
  }

  slices.forEach((circle, idx) => {
    circle.addEventListener("click", (e) => {
      e.stopPropagation();
      runDonut(idx);
    });
  });

  legendItems.forEach((li, idx) => {
    li.addEventListener("click", () => runDonut(idx));
  });

  if (svg) {
    svg.addEventListener("click", () => runDonut(-1));
  }
}

// Project category filtering on projects.html
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        card.style.display =
          filter === "all" || category === filter ? "flex" : "none";
      });
    });
  });
}

// Contact form demo handler
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    formStatus.textContent = `Thanks, ${name}! (Prototype preview — connect Formspree to receive real emails.)`;
    contactForm.reset();
  });
}
