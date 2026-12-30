import * as React from "react";

interface AreaChartProps {
  data: number[];
  labels?: string[];
  color?: string;
  height?: number;
  title: string;
  secondaryData?: number[];
  secondaryColor?: string;
}

export const AreaChart: React.FC<AreaChartProps> = ({
  data,
  labels,
  color = "var(--docs-accent)",
  height = 140,
  title,
  secondaryData,
  secondaryColor = "var(--docs-purple)",
}) => {
  const width = 420;
  const padX = 8;
  const padY = 12;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2 - (labels ? 18 : 0);
  const all = secondaryData ? [...data, ...secondaryData] : data;
  const min = Math.min(...all) * 0.9;
  const max = Math.max(...all) * 1.05 || 1;
  const span = Math.max(1e-6, max - min);
  const gradId = React.useId().replace(/:/g, "");

  const toPoints = (series: number[]) =>
    series.map((v, idx) => {
      const x = padX + (idx / Math.max(1, series.length - 1)) * chartW;
      const y = padY + chartH - ((v - min) / span) * chartH;
      return { x, y };
    });

  const pts = toPoints(data);
  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(
    padY + chartH
  ).toFixed(1)} L${pts[0].x.toFixed(1)},${(padY + chartH).toFixed(1)} Z`;

  const secPath = secondaryData
    ? toPoints(secondaryData)
        .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
        .join(" ")
    : null;

  return (
    <svg
      role="img"
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full"
      style={{ display: "block", minHeight: 80 }}
      preserveAspectRatio="none"
    >
      <title>{title}</title>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((t) => (
        <line
          key={t}
          x1={padX}
          x2={width - padX}
          y1={padY + chartH * t}
          y2={padY + chartH * t}
          stroke="var(--docs-border)"
          strokeDasharray="3 4"
        />
      ))}
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {secPath ? (
        <path
          d={secPath}
          fill="none"
          stroke={secondaryColor}
          strokeWidth="1.8"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
      ) : null}
      {labels
        ? labels.map((lbl, idx) => {
            if (labels.length > 7 && idx % 2 === 1 && idx !== labels.length - 1) {
              return null;
            }
            const x = padX + (idx / Math.max(1, labels.length - 1)) * chartW;
            return (
              <text
                key={`${lbl}-${idx}`}
                x={x}
                y={height - 4}
                textAnchor={idx === 0 ? "start" : idx === labels.length - 1 ? "end" : "middle"}
                fontSize="10"
                fill="var(--docs-text-muted)"
              >
                {lbl}
              </text>
            );
          })
        : null}
    </svg>
  );
};

interface BarChartProps {
  data: { label: string; value: number; color?: string }[];
  title: string;
  height?: number;
  unit?: string;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  title,
  height = 140,
  unit = "",
}) => {
  const width = 380;
  const max = Math.max(...data.map((d) => d.value), 1);
  const padB = 22;
  const padT = 10;
  const chartH = height - padB - padT;
  const gap = 8;
  const barW = Math.max(10, (width - gap * (data.length + 1)) / data.length);

  return (
    <svg
      role="img"
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full"
      style={{ display: "block", minHeight: 80 }}
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{title}</title>
      {data.map((d, idx) => {
        const bh = Math.max(4, (d.value / max) * chartH);
        const x = gap + idx * (barW + gap);
        const y = padT + (chartH - bh);
        return (
          <g key={d.label}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={bh}
              rx={Math.min(5, barW / 3)}
              fill={d.color ?? "var(--docs-accent)"}
              opacity="0.9"
            >
              <title>
                {d.label}: {d.value}
                {unit}
              </title>
            </rect>
            <text
              x={x + barW / 2}
              y={height - 6}
              textAnchor="middle"
              fontSize="10"
              fill="var(--docs-text-muted)"
            >
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

interface DonutChartProps {
  segments: { label: string; value: number; color: string }[];
  title: string;
  centerLabel?: string;
  centerSub?: string;
  size?: number;
}

export const DonutChart: React.FC<DonutChartProps> = ({
  segments,
  title,
  centerLabel,
  centerSub,
  size = 132,
}) => {
  const total = segments.reduce((acc, s) => acc + s.value, 0) || 1;
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <svg
      role="img"
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      style={{ display: "block", flexShrink: 0 }}
    >
      <title>{title}</title>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--docs-surface-subtle)"
        strokeWidth={stroke}
      />
      {segments.map((seg) => {
        const dash = (seg.value / total) * circumference;
        const currentOffset = offset;
        offset += dash;
        return (
          <circle
            key={seg.label}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={stroke}
            strokeDasharray={`${Math.max(0, dash - 2)} ${circumference}`}
            strokeDashoffset={-currentOffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          >
            <title>
              {seg.label}: {Math.round((seg.value / total) * 100)}%
            </title>
          </circle>
        );
      })}
      {centerLabel ? (
        <text
          x={size / 2}
          y={size / 2 - (centerSub ? 3 : -4)}
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill="var(--docs-text)"
        >
          {centerLabel}
        </text>
      ) : null}
      {centerSub ? (
        <text
          x={size / 2}
          y={size / 2 + 13}
          textAnchor="middle"
          fontSize="10"
          fill="var(--docs-text-muted)"
        >
          {centerSub}
        </text>
      ) : null}
    </svg>
  );
};

interface SparklineProps {
  data: number[];
  color?: string;
  height?: number;
  title: string;
}

export const Sparkline: React.FC<SparklineProps> = ({
  data,
  color = "var(--docs-success)",
  height = 36,
  title,
}) => {
  const w = 140;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = Math.max(1e-6, max - min);
  const path = data
    .map((v, i) => {
      const x = (i / Math.max(1, data.length - 1)) * w;
      const y = height - 4 - ((v - min) / span) * (height - 8);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      role="img"
      viewBox={`0 0 ${w} ${height}`}
      style={{ width: "100%", height, display: "block" }}
      preserveAspectRatio="none"
    >
      <title>{title}</title>
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

interface Candle {
  o: number;
  h: number;
  l: number;
  c: number;
}

export const CandlestickChart: React.FC<{ candles: Candle[]; title: string }> = ({
  candles,
  title,
}) => {
  const w = 440;
  const h = 165;
  const pad = 10;
  const min = Math.min(...candles.map((c) => c.l));
  const max = Math.max(...candles.map((c) => c.h));
  const span = Math.max(1e-6, max - min);
  const step = (w - pad * 2) / candles.length;
  const yOf = (price: number) => pad + (h - pad * 2) - ((price - min) / span) * (h - pad * 2);

  return (
    <svg
      role="img"
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-full"
      style={{ display: "block", minHeight: 110 }}
      preserveAspectRatio="none"
    >
      <title>{title}</title>
      {[0.25, 0.5, 0.75].map((t) => (
        <line
          key={t}
          x1={pad}
          x2={w - pad}
          y1={pad + (h - pad * 2) * t}
          y2={pad + (h - pad * 2) * t}
          stroke="var(--docs-border)"
          strokeDasharray="3 4"
        />
      ))}
      {candles.map((c, idx) => {
        const up = c.c >= c.o;
        const fill = up ? "var(--docs-success)" : "var(--docs-danger)";
        const cx = pad + idx * step + step / 2;
        const bodyTop = yOf(Math.max(c.o, c.c));
        const bodyBottom = yOf(Math.min(c.o, c.c));
        const bodyH = Math.max(2, bodyBottom - bodyTop);
        return (
          <g key={idx}>
            <line x1={cx} x2={cx} y1={yOf(c.h)} y2={yOf(c.l)} stroke={fill} strokeWidth="1.4" />
            <rect
              x={cx - step * 0.3}
              y={bodyTop}
              width={step * 0.6}
              height={bodyH}
              rx={1.5}
              fill={fill}
            />
          </g>
        );
      })}
    </svg>
  );
};

export const RadialGauge: React.FC<{
  value: number;
  max?: number;
  label: string;
  color?: string;
}> = ({ value, max = 100, label, color = "var(--docs-accent)" }) => {
  const pct = Math.max(0, Math.min(1, value / max));
  const r = 38;
  const circ = 2 * Math.PI * r;
  return (
    <svg role="img" viewBox="0 0 100 100" width={92} height={92} style={{ display: "block" }}>
      <title>
        {label}: {Math.round(pct * 100)}%
      </title>
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="var(--docs-surface-subtle)"
        strokeWidth="9"
      />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="9"
        strokeDasharray={`${pct * circ} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
      <text
        x="50"
        y="49"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="var(--docs-text)"
      >
        {Math.round(pct * 100)}%
      </text>
      <text x="50" y="63" textAnchor="middle" fontSize="9" fill="var(--docs-text-muted)">
        {label}
      </text>
    </svg>
  );
};

export const HeatmapGrid: React.FC<{
  values: number[];
  cols?: number;
  title: string;
  color?: string;
}> = ({ values, cols = 12, title, color = "var(--docs-accent)" }) => {
  const max = Math.max(...values, 1);
  return (
    <div
      role="img"
      aria-label={title}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gap: 4,
        width: "100%",
      }}
    >
      {values.map((v, i) => (
        <div
          key={i}
          title={`Bucket ${i + 1}: ${v}ms`}
          style={{
            height: 18,
            borderRadius: 4,
            background: color,
            opacity: 0.14 + (v / max) * 0.86,
          }}
        />
      ))}
    </div>
  );
};

export const WaveformBars: React.FC<{
  bars: number[];
  progress?: number;
  title: string;
}> = ({ bars, progress = 0.42, title }) => (
  <svg
    role="img"
    viewBox={`0 0 ${bars.length * 6} 56`}
    style={{ width: "100%", height: 56, display: "block" }}
    preserveAspectRatio="none"
  >
    <title>{title}</title>
    {bars.map((amp, i) => {
      const h = Math.max(4, amp * 48);
      const y = (56 - h) / 2;
      const active = i / bars.length <= progress;
      return (
        <rect
          key={i}
          x={i * 6 + 1}
          y={y}
          width={3.5}
          height={h}
          rx={1.75}
          fill={active ? "var(--docs-accent)" : "var(--docs-border-strong)"}
        />
      );
    })}
  </svg>
);
