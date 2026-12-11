export function downloadResumeFile() {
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
