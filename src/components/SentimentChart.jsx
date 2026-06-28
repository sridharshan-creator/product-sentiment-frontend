import React from "react";

function SentimentChart() {

  const data = [
    { name: "Positive", value: 82, color: "#22c55e" },
    { name: "Neutral", value: 12, color: "#facc15" },
    { name: "Negative", value: 6, color: "#ef4444" }
  ];

  const total = data.reduce((a, b) => a + b.value, 0);

  let offset = 0;

  return (
    <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>

      {/* DONUT */}
      <svg width="240" height="240" viewBox="0 0 36 36">

        {data.map((d, i) => {
          const dash = (d.value / total) * 100;

          const circle = (
            <circle
              key={i}
              cx="18"
              cy="18"
              r="15.9"
              fill="none"
              stroke={d.color}
              strokeWidth="4"
              strokeDasharray={`${dash} ${100 - dash}`}
              strokeDashoffset={100 - offset}
            />
          );

          offset += dash;
          return circle;
        })}

        <text
          x="18"
          y="18"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="4"
          fill="#333"
        >
          Sentiment
        </text>

      </svg>

      {/* LEGEND */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

        {data.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "12px",
              height: "12px",
              background: d.color,
              borderRadius: "50%"
            }} />
            <span style={{ fontSize: "14px" }}>
              {d.name} ({d.value}%)
            </span>
          </div>
        ))}

      </div>

    </div>
  );
}

export default SentimentChart;