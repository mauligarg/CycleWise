import React from 'react';

const PHASES = [
  { key: "menstrual", label: "Menstrual", range: [1, 5], color: "var(--phase-menstrual)" },
  { key: "follicular", label: "Follicular", range: [6, 13], color: "var(--phase-follicular)" },
  { key: "ovulation", label: "Ovulation", range: [14, 16], color: "var(--phase-ovulation)" },
  { key: "luteal", label: "Luteal", range: [17, 30], color: "var(--phase-luteal)" },
];

const CycleOverview = ({ stats, size = 260, strokeWidth = 14 }) => {
  const {
    hasData = true,
    currentCycleDay = 1,
    avgCycleLength = 28,
    daysUntilNextPeriod = 28,
    currentPhase = { name: 'Follicular' }
  } = stats || {};

  const day = hasData ? currentCycleDay : 1;
  const cycleLength = avgCycleLength;
  const r = (size - strokeWidth) / 2;
  const cx = size / 2, cy = size / 2;
  const circumference = 2 * Math.PI * r;
  const gapDeg = 3;

  const currentPhaseKey = (currentPhase.name || 'Follicular').toLowerCase();

  const arcs = PHASES.map((p) => {
    const startFrac = (p.range[0] - 1) / cycleLength;
    const endFrac = p.range[1] / cycleLength;
    const startAngle = startFrac * 360 - 90 + gapDeg / 2;
    const endAngle = endFrac * 360 - 90 - gapDeg / 2;
    const len = Math.max(0, ((endAngle - startAngle) / 360) * circumference);
    const offset = ((startAngle + 90) / 360) * circumference;
    return { ...p, len, offset };
  });

  const markerFrac = (day - 0.5) / cycleLength;
  const markerAngle = markerFrac * 360 - 90;
  const markerRad = (markerAngle * Math.PI) / 180;
  const mx = cx + r * Math.cos(markerRad);
  const my = cy + r * Math.sin(markerRad);

  const displayPhaseName = hasData ? (currentPhase.name || 'Follicular') : 'Welcome';
  const displayDays = hasData ? Math.max(0, daysUntilNextPeriod) : '--';
  const displaySubLabel = hasData ? 'days until period' : 'add first period';

  return (
    <div className="cw-phase-ring-container">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke="var(--bg-surface-hover)"
          strokeWidth={strokeWidth}
        />
        {arcs.map((a) => {
          const isActive = hasData && a.key === currentPhaseKey;
          return (
            <circle
              key={a.key}
              cx={cx} cy={cy} r={r}
              fill="none"
              stroke={a.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${a.len} ${circumference}`}
              strokeDashoffset={-a.offset}
              strokeLinecap="round"
              opacity={isActive ? 1 : 0.45}
            />
          );
        })}
        {hasData && (
          <circle
            cx={mx} cy={my} r={7}
            fill="var(--bg-surface)"
            stroke={arcs.find(a => a.key === currentPhaseKey)?.color || "var(--color-primary)"}
            strokeWidth={3}
          />
        )}
        <text
          x={cx} y={cy - 18}
          textAnchor="middle"
          className="cw-display"
          fill="var(--text-main)"
          fontSize="15"
          fontWeight="500"
        >
          {displayPhaseName}
        </text>
        <text
          x={cx} y={cy + 16}
          textAnchor="middle"
          className="cw-display"
          fill="var(--text-main)"
          fontSize={hasData ? "40" : "32"}
          fontWeight="500"
        >
          {displayDays}
        </text>
        <text
          x={cx} y={cy + 38}
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="11"
          letterSpacing="0.5"
        >
          {displaySubLabel}
        </text>
      </svg>

      <style>{`
        .cw-phase-ring-container {
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </div>
  );
};

export default CycleOverview;
