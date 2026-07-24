import { SOURCE_COLORS, type SourceSlice } from "./data";

// r chosen so circumference = 100 → dash length equals the percentage directly.
const R = 15.91549;
const GAP = 1.4; // 2px surface gap between segments (in circumference units)

export default function SourceBreakdown({ data }: { data: SourceSlice[] }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  let offset = 0;

  return (
    <div className="pie-wrap">
      <svg className="pie" viewBox="0 0 42 42" role="img" aria-label="Data sources">
        <circle className="pie-track" cx="21" cy="21" r={R} />
        {data.map((d) => {
          const len = (d.value / total) * 100;
          const dash = Math.max(len - GAP, 0.5);
          const seg = (
            <circle
              key={d.name}
              cx="21"
              cy="21"
              r={R}
              className="pie-seg"
              stroke={SOURCE_COLORS[d.name] ?? "#9aa0a6"}
              strokeDasharray={`${dash} ${100 - dash}`}
              strokeDashoffset={-offset}
            />
          );
          offset += len;
          return seg;
        })}
      </svg>

      <ul className="pie-legend">
        {data.map((d) => (
          <li key={d.name}>
            <span
              className="pie-dot"
              style={{ background: SOURCE_COLORS[d.name] ?? "#9aa0a6" }}
            />
            <span className="pie-name">{d.name}</span>
            <span className="pie-pct">{Math.round((d.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
