import React, { useState } from 'react';
import { AreaType } from '../types';

interface RadarChartProps {
  scores: Record<AreaType, number>; // 0 - 100 for each area
}

export const RadarChart: React.FC<RadarChartProps> = ({ scores }) => {
  const [hoveredArea, setHoveredArea] = useState<AreaType | null>(null);

  const size = 320;
  const center = size / 2;
  const radius = 105;

  // Urutan sumbu searah jarum jam dari atas
  const axes: { area: AreaType; angleDeg: number; labelXOffset: number; labelYOffset: number }[] = [
    { area: 'Message Handling', angleDeg: -90, labelXOffset: 0, labelYOffset: -26 },
    { area: 'MFA', angleDeg: -18, labelXOffset: 46, labelYOffset: 0 },
    { area: 'Backup', angleDeg: 54, labelXOffset: 24, labelYOffset: 22 },
    { area: 'Update', angleDeg: 126, labelXOffset: -24, labelYOffset: 22 },
    { area: 'Password', angleDeg: 198, labelXOffset: -46, labelYOffset: 0 },
  ];

  const getCoordinates = (angleDeg: number, distance: number) => {
    const angleRad = (angleDeg * Math.PI) / 180;
    return {
      x: center + distance * Math.cos(angleRad),
      y: center + distance * Math.sin(angleRad),
    };
  };

  // Garis grid 20% sampai 100%
  const levels = [0.2, 0.4, 0.6, 0.8, 1.0];

  const dataPoints = axes.map((axis) => {
    const score = Math.max(0, Math.min(100, scores[axis.area] ?? 0));
    const dist = (score / 100) * radius;
    return {
      ...axis,
      score,
      coords: getCoordinates(axis.angleDeg, dist),
    };
  });

  const dataPolygonString = dataPoints.map((p) => `${p.coords.x},${p.coords.y}`).join(' ');

  return (
    <div className="relative flex flex-col items-center justify-center p-2 select-none">
      <svg
        viewBox="-30 5 380 292"
        className="w-full max-w-[340px] h-auto overflow-visible drop-shadow-xs"
      >
        {levels.map((level, idx) => {
          const points = axes
            .map((axis) => {
              const { x, y } = getCoordinates(axis.angleDeg, radius * level);
              return `${x},${y}`;
            })
            .join(' ');

          return (
            <polygon
              key={`grid-${idx}`}
              points={points}
              fill={idx % 2 === 0 ? '#FBF3E6' : '#FFFFFF'}
              stroke="#CFC6B8"
              strokeWidth={idx === levels.length - 1 ? '1.5' : '1'}
              opacity="0.85"
            />
          );
        })}

        {axes.map((axis) => {
          const outer = getCoordinates(axis.angleDeg, radius);
          return (
            <line
              key={`axis-${axis.area}`}
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              stroke="#CFC6B8"
              strokeWidth="1.2"
              strokeDasharray="2 2"
            />
          );
        })}

        <polygon
          points={dataPolygonString}
          fill="#FED3A7"
          fillOpacity="0.8"
          stroke="#5E3A2B"
          strokeWidth="2.2"
          className="transition-all duration-500 ease-out"
        />

        {dataPoints.map((p) => (
          <g
            key={`point-${p.area}`}
            className="cursor-pointer"
            onMouseEnter={() => setHoveredArea(p.area)}
            onMouseLeave={() => setHoveredArea(null)}
          >
            <circle
              cx={p.coords.x}
              cy={p.coords.y}
              r={hoveredArea === p.area ? 8 : 5}
              fill="#2C2825"
              className="transition-all duration-200"
            />
            <circle
              cx={p.coords.x}
              cy={p.coords.y}
              r={hoveredArea === p.area ? 4 : 2.5}
              fill="#FED9B7"
            />
          </g>
        ))}

        {axes.map((axis) => {
          const outer = getCoordinates(axis.angleDeg, radius);
          const score = Math.round(scores[axis.area] ?? 0);
          const isHovered = hoveredArea === axis.area;

          return (
            <g
              key={`label-${axis.area}`}
              className="cursor-pointer transition-transform"
              onMouseEnter={() => setHoveredArea(axis.area)}
              onMouseLeave={() => setHoveredArea(null)}
            >
              <text
                x={outer.x + axis.labelXOffset}
                y={outer.y + axis.labelYOffset}
                textAnchor="middle" letterSpacing="1.4"
                className={`font-editorial text-[16px] transition-colors ${
                  isHovered ? 'fill-[#5E3A2B] font-bold underline' : 'fill-[#2C2825] font-medium'
                }`}
              >
                {axis.area}
              </text>
              <text
                x={outer.x + axis.labelXOffset}
                y={outer.y + axis.labelYOffset + 19}
                textAnchor="middle" letterSpacing="1.4"
                className="font-mono text-[14px] fill-[#8A6A52] font-semibold"
              >
                {score}%
              </text>
            </g>
          );
        })}
      </svg>

      {hoveredArea && (
        <div className="mt-2 bg-[#3A2418] text-[#FBEBD6] text-xs px-3 py-1.5 rounded-full shadow-md animate-in fade-in zoom-in-95 duration-100 flex items-center gap-2">
          <span className="font-semibold">{hoveredArea}:</span>
          <span className="font-mono text-[#FED9B7] font-bold">
            {Math.round(scores[hoveredArea])} / 100
          </span>
        </div>
      )}
    </div>
  );
};
