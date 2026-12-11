import { useState } from "react";

const SLICES = [
  {
    label: "Python Programming",
    pct: "45%",
    color: "#7c3aed",
    dashArray: "147 327",
    dashOffset: "0",
  },
  {
    label: "Digital Marketing",
    pct: "30%",
    color: "#06b6d4",
    dashArray: "98 327",
    dashOffset: "-147",
  },
  {
    label: "Sentiment & Data Analysis",
    pct: "25%",
    color: "#ec4899",
    dashArray: "82 327",
    dashOffset: "-245",
  },
];

export default function DonutChartCard() {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [readout, setReadout] = useState(
    "Click any slice or legend item to run animation"
  );

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    if (idx >= 0) {
      setReadout(`Selected: ${SLICES[idx].label} (${SLICES[idx].pct})`);
    } else {
      setReadout("All Skills Combined: 100%");
    }
  };

  return (
    <div className="card chart-card">
      <h3>Technical Skills</h3>
      <p className="chart-sub">
        Balance across programming, analytics, and digital marketing
      </p>
      <div className="donut-wrap">
        <svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          aria-label="Technical Skills Donut Chart"
          onClick={() => handleSelect(-1)}
        >
          <circle
            cx="70"
            cy="70"
            r="52"
            fill="none"
            stroke="#253352"
            strokeWidth="18"
          />
          {SLICES.map((slice, idx) => (
            <circle
              key={slice.label}
              cx="70"
              cy="70"
              r="52"
              fill="none"
              stroke={slice.color}
              strokeWidth={activeIndex === idx ? "22" : "18"}
              strokeDasharray={slice.dashArray}
              strokeDashoffset={slice.dashOffset}
              transform="rotate(-90 70 70)"
              style={{
                opacity:
                  activeIndex === -1 || activeIndex === idx ? "1" : "0.35",
                transition: "all 0.35s ease",
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleSelect(idx);
              }}
            />
          ))}
          <text
            x="70"
            y="75"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="14"
            fontWeight="700"
          >
            {activeIndex >= 0 ? SLICES[activeIndex].pct : "100%"}
          </text>
        </svg>

        <ul className="legend-list">
          {SLICES.map((slice, idx) => (
            <li
              key={slice.label}
              className={activeIndex === idx ? "is-active" : ""}
              onClick={() => handleSelect(idx)}
            >
              <span
                className="legend-dot"
                style={{ background: slice.color }}
              />
              {slice.label} ({slice.pct})
            </li>
          ))}
        </ul>
      </div>
      <div className="chart-readout">{readout}</div>
    </div>
  );
}
