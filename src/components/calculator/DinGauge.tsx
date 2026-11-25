

import { useState, useEffect, useRef } from 'react';
import { getCalcUi } from '../../i18n/client-ui';

interface DinGaugeProps {
  din: number;
  lang?: string;
}

// Helper to convert polar coordinates to Cartesian
function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees - 180) * Math.PI / 180.0;
  return {
    x: centerX + (radius * Math.cos(angleInRadians)),
    y: centerY + (radius * Math.sin(angleInRadians))
  };
}

// Helper to draw an SVG arc
function describeArc(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    "M", start.x, start.y, 
    "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y
  ].join(" ");
}

export function DinGauge({ din, lang = 'en' }: DinGaugeProps) {
  const t = getCalcUi(lang);
  const MAX_DIN = 15;
  const clampedDin = Math.min(Math.max(din, 0), MAX_DIN);
  
  const cx = 100;
  const cy = 95;
  const r = 75;

  const dinToAngle = (val: number) => (val / MAX_DIN) * 180;

  // Visual Safety Zones matching ISO torque spectrum
  const zones = [
    { start: 0, end: 3.25, stroke: "#10B981", label: "Beginner" },     // Emerald
    { start: 3.25, end: 7.75, stroke: "#38BDF8", label: "Standard" },   // Glacier Blue
    { start: 7.75, end: 10.75, stroke: "#F59E0B", label: "Advanced" },  // Amber
    { start: 10.75, end: MAX_DIN, stroke: "#F43F5E", label: "Expert" }, // Rose/Red
  ];

  // Ticks every 1 DIN unit
  const ticks = Array.from({ length: 15 }, (_, i) => i + 1);
  const needleAngle = dinToAngle(clampedDin);

  // Micro-feedback: Smooth animated number transition (150-250ms ease)
  const [animatedDin, setAnimatedDin] = useState<number>(din);
  const prevDinRef = useRef<number>(din);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnimatedDin(din);
      prevDinRef.current = din;
      return;
    }

    const startVal = prevDinRef.current;
    const endVal = din;
    const duration = 200; // 200ms ease
    const startTime = performance.now();

    let frameId: number;
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // Ease out cubic
      const current = startVal + (endVal - startVal) * ease;
      setAnimatedDin(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setAnimatedDin(endVal);
        prevDinRef.current = endVal;
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [din]);

  return (
    <div className="relative flex flex-col items-center justify-center p-4 w-full">
      <svg
        className="w-full max-w-[280px] h-auto drop-shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
        viewBox="0 0 200 125"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background Track */}
        <path
          d={describeArc(cx, cy, r, 0, 180)}
          stroke="var(--theme-hairline)"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Dynamic Colored Safety Zones */}
        {zones.map((zone, i) => (
          <path
            key={i}
            d={describeArc(cx, cy, r, dinToAngle(zone.start), dinToAngle(zone.end))}
            stroke={zone.stroke}
            strokeWidth="10"
            strokeLinecap={i === 0 ? "round" : i === zones.length - 1 ? "round" : "butt"}
            className="opacity-85"
          />
        ))}

        {/* Precision Calibration Ticks */}
        {ticks.map(tick => {
          const angle = dinToAngle(tick);
          const inner = polarToCartesian(cx, cy, r - 5, angle);
          const outer = polarToCartesian(cx, cy, r + 5, angle);
          const isMajor = tick % 3 === 0;
          return (
            <g key={tick}>
              <line
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke="var(--theme-canvas)"
                strokeWidth={isMajor ? "2" : "1"}
                className={isMajor ? "opacity-90" : "opacity-60"}
              />
            </g>
          );
        })}

        {/* Gauge Needle with 200ms Ease Transition & Reduced Motion Support */}
        <g 
          className="transition-transform duration-200 ease-out motion-reduce:transition-none origin-[100px_95px]"
          style={{ transform: `rotate(${needleAngle - 90}deg)` }}
        >
          {/* Needle Center Body */}
          <polygon
            points="98,95 102,95 100,18"
            fill="var(--theme-ink)"
          />
          {/* Central Pivot Hub */}
          <circle cx={cx} cy={cy} r="6" fill="var(--theme-ink)" />
          <circle cx={cx} cy={cy} r="2" fill="var(--theme-canvas)" />
        </g>
      </svg>

      {/* Numerical Readout */}
      <div className="flex flex-col items-center mt-2">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl sm:text-5xl font-mono font-bold text-ink tracking-tight numeric-readout">
            {animatedDin.toFixed(2)}
          </span>
          <span className="text-sm font-mono text-mute font-medium">{t.common.din}</span>
        </div>
        <span className="text-[11px] text-mute mt-1 uppercase tracking-widest font-mono">{t.gauge.torqueLabel}</span>
      </div>
    </div>
  );
}
