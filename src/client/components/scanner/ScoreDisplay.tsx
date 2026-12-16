import React from 'react';
import './ScoreDisplay.css';

export default function ScoreDisplay({ score, label, size = "large", trend = null, color = null, activeColor = null }) {
  const trendIcon = trend === "improving" ? "↗" : trend === "declining" ? "↘" : trend === "stable" ? "→" : "";
  const trendClass = trend === "improving" ? "trend-up" : trend === "declining" ? "trend-down" : "trend-stable";

  return (
    <div
      className={`score-display score-display--${size}`}
      style={activeColor ? { borderColor: activeColor, boxShadow: `0 0 0 2px ${activeColor}33` } : {}}
    >
      <div className="score-display__value" style={color ? { color: color } : {}}>
        {score}
        {trend && (
          <span className={`score-display__trend ${trendClass}`}>
            {trendIcon}
          </span>
        )}
      </div>
      <div className="score-display__label">{label}</div>
    </div>
  );
}