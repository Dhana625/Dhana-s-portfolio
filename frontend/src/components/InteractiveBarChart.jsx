import { useState, useRef } from "react";

export default function InteractiveBarChart({
  title,
  subtitle,
  items,
  style,
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [animatedValues, setAnimatedValues] = useState(
    items.map((item) => item.value)
  );
  const [widths, setWidths] = useState(items.map((item) => `${item.value}%`));
  const [readout, setReadout] = useState(
    "Click any bar to animate & inspect details"
  );
  const rafRef = useRef(null);

  const handleBarClick = (idx) => {
    const item = items[idx];
    setActiveIndex(idx);
    setReadout(`Running: ${item.label} — ${item.value}%`);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    setWidths((prev) => prev.map((w, i) => (i === idx ? "0%" : w)));

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setWidths((prev) =>
          prev.map((w, i) => (i === idx ? `${item.value}%` : w))
        );
      });
    });

    const duration = 650;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const current = Math.round(progress * item.value);
      setAnimatedValues((prev) =>
        prev.map((v, i) => (i === idx ? current : v))
      );
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <div className="card chart-card" style={style}>
      <h3>{title}</h3>
      <p className="chart-sub">{subtitle}</p>

      {items.map((item, idx) => (
        <div
          key={item.label}
          className={`bar-row ${activeIndex === idx ? "is-active" : ""}`}
          onClick={() => handleBarClick(idx)}
        >
          <div className="bar-label">
            <span>{item.label}</span>
            <strong>{animatedValues[idx]}%</strong>
          </div>
          <div className="bar-track">
            <div
              className={`bar-fill ${item.colorClass}`}
              style={{ width: widths[idx] }}
            />
          </div>
        </div>
      ))}

      <div className="chart-readout">{readout}</div>
    </div>
  );
}
