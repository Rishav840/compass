import React from 'react';

interface CompassRoseProps {
  heading: number;
  beta: number; // tilt x
  gamma: number; // tilt y
  sunTimes: { sunriseAzimuth: number; sunsetAzimuth: number } | null;
  qibla: number | null;
  showSunLines: boolean;
}

const CompassRose: React.FC<CompassRoseProps> = ({ heading, beta, gamma, sunTimes, qibla, showSunLines }) => {
  // Balance dot position (clamped)
  const dotX = Math.max(-20, Math.min(20, gamma));
  const dotY = Math.max(-20, Math.min(20, beta));

  const directions = [
    { label: 'N', angle: 0, priority: 1, color: '#ff4d4d' },
    { label: 'NE', angle: 45, priority: 2 },
    { label: 'E', angle: 90, priority: 1 },
    { label: 'SE', angle: 135, priority: 2 },
    { label: 'S', angle: 180, priority: 1 },
    { label: 'SW', angle: 225, priority: 2 },
    { label: 'W', angle: 270, priority: 1 },
    { label: 'NW', angle: 315, priority: 2 },
  ];

  const degrees = [30, 60, 120, 150, 210, 240, 300, 330];

  return (
    <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
      {/* Fixed Outer Ring */}
      <div className="absolute inset-0 rounded-full border border-canvas-soft-2 ring-1 ring-hairline/20" />

      {/* Rotating Rose */}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full transition-transform duration-100 ease-out drop-shadow-2xl"
        style={{ transform: `rotate(${-heading}deg)` }}
      >
        {/* North Highlight - Distinct Red Marker */}
        <path d="M100 12 L106 25 L94 25 Z" fill="#ff4d4d" transform="rotate(0 100 100)" />

        {/* Degree Ticks */}
        {Array.from({ length: 72 }).map((_, i) => {
          const angle = i * 5;
          if (angle === 0) return null; // Remove white line (tick) from north point arrow
          const isLarge = angle % 30 === 0;
          const isMedium = angle % 10 === 0 && !isLarge;
          return (
            <line
              key={i}
              x1="100"
              y1={isLarge ? "12" : isMedium ? "16" : "20"}
              x2="100"
              y2="25"
              stroke="currentColor"
              className="text-ink"
              strokeWidth={isLarge ? "1.5" : isMedium ? "1" : "0.5"}
              strokeOpacity={isLarge ? "0.9" : isMedium ? "0.6" : "0.3"}
              transform={`rotate(${angle} 100 100)`}
            />
          );
        })}

        {/* Direction Labels */}
        {directions.map((dir) => (
          <text
            key={dir.label}
            x="100"
            y="42"
            fill={dir.color || "currentColor"}
            fontSize={dir.priority === 1 ? "14" : "8"}
            fontWeight={dir.priority === 1 ? "700" : "500"}
            textAnchor="middle"
            transform={`rotate(${dir.angle} 100 100)`}
            className={`font-geist select-none ${!dir.color ? 'text-ink' : ''}`}
            fillOpacity={dir.priority === 1 ? "1" : "0.7"}
          >
            {dir.label}
          </text>
        ))}

        {/* Degree Labels */}
        {degrees.map((deg) => (
          <text
            key={deg}
            x="100"
            y="35"
            fill="currentColor"
            fontSize="7"
            fontWeight="400"
            textAnchor="middle"
            transform={`rotate(${deg} 100 100)`}
            className="font-geist select-none text-ink"
            fillOpacity="0.5"
          >
            {deg}
          </text>
        ))}

        {/* Qibla Line */}
        {qibla !== null && (
          <g transform={`rotate(${qibla} 100 100)`}>
            <line x1="100" y1="100" x2="100" y2="40" stroke="#50e3c2" strokeWidth="2" strokeDasharray="4 2" />
            <circle cx="100" cy="40" r="2.5" fill="#50e3c2" />
          </g>
        )}

        {/* Sunrise Line with Sun Icon */}
        {showSunLines && sunTimes && (
          <g transform={`rotate(${sunTimes.sunriseAzimuth} 100 100)`}>
            <line x1="100" y1="100" x2="100" y2="52" stroke="#f9cb28" strokeWidth="1.5" strokeOpacity="0.8" />
            {/* Sun Icon */}
            <g transform="translate(100, 45)">
              <circle r="3" fill="#f9cb28" />
              {Array.from({ length: 8 }).map((_, j) => (
                <line 
                  key={j} 
                  y1="-4.5" 
                  y2="-6" 
                  stroke="#f9cb28" 
                  strokeWidth="0.8" 
                  transform={`rotate(${j * 45})`} 
                />
              ))}
            </g>
          </g>
        )}

        {/* Sunset Line with Moon Icon */}
        {showSunLines && sunTimes && (
          <g transform={`rotate(${sunTimes.sunsetAzimuth} 100 100)`}>
            <line x1="100" y1="100" x2="100" y2="52" stroke="#ff4d4d" strokeWidth="1.5" strokeOpacity="0.8" />
            {/* Moon Icon */}
            <g transform="translate(100, 45)">
              <path 
                d="M-2.25 -2.25 A 3.375 3.375 0 1 1 -2.25 2.25 A 2.625 2.625 0 1 0 -2.25 -2.25" 
                fill="#ff4d4d" 
                transform="rotate(-20)"
              />
            </g>
          </g>
        )}
      </svg>

      {/* Fixed Center Marker - Replaced line with a subtle notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-red-500 z-10 [clip-path:polygon(50%_100%,0_0,100%_0)] shadow-lg" />

      {/* Balance Dot Container */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-10 h-10 rounded-full border border-ink/10 bg-canvas/20 backdrop-blur-sm flex items-center justify-center">
            <div className="w-2 h-2 rounded-full border border-ink/20" />
            <div 
                className="absolute w-2.5 h-2.5 rounded-full bg-ink transition-transform duration-75 ease-linear shadow-sm"
                style={{ transform: `translate(${dotX * 2.5}px, ${dotY * 2.5}px)` }}
            />
        </div>
      </div>
    </div>
  );
};

export default CompassRose;