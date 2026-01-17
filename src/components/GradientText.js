import React from "react";
import "../style.css"; // This is where you'll add your styles

export default function GradientText({
  children,
  className = "",
  colors = ["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"],
  hoverColors, // New prop for hover state
  animationSpeed = 8,
  showBorder = false,
}) {
  const [isHovered, setIsHovered] = React.useState(false);

  const currentColors = isHovered && hoverColors ? hoverColors : colors;

  const gradientStyle = {
    backgroundImage: `linear-gradient(to right, ${currentColors.join(", ")})`,
    animationDuration: `${animationSpeed}s`,
  };

  return (
    <div
      className={`animated-gradient-text ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {showBorder && <div className="gradient-overlay" style={gradientStyle}></div>}
      <div className="text-content" style={gradientStyle}>
        {children}
      </div>
    </div>
  );
}

