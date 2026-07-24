const MONTHS = [
  "Jun", "Jul", "Aug", "Sep", "Oct", "Nov",
  "Dec", "Jan", "Feb", "Mar", "Apr", "May",
];

interface Props {
  current: number[];
  avg: number[];
  /** "full" shows axes/ticks; "mini" is a compact card sparkline. */
  variant?: "full" | "mini";
}

export default function TrendChart({ current, avg, variant = "full" }: Props) {
  const mini = variant === "mini";
  const W = 760;
  const H = 240;
  const padL = mini ? 26 : 44;
  const padR = mini ? 10 : 20;
  const padT = 16;
  const padB = mini ? 22 : 40;

  const sx = (i: number, n: number) =>
    padL + ((W - padL - padR) * i) / (n - 1);
  const sy = (v: number) => padT + (H - padT - padB) * (1 - v / 100);

  const toPath = (vals: number[]) =>
    vals
      .map((v, i) => `${i === 0 ? "M" : "L"} ${sx(i, vals.length).toFixed(1)} ${sy(v).toFixed(1)}`)
      .join(" ");

  const yTicks = mini ? [0, 50, 100] : [0, 25, 50, 75, 100];

  return (
    <svg
      className={`tc ${mini ? "tc-mini" : "tc-full"}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="Interest over time"
    >
      {yTicks.map((v) => (
        <g key={v}>
          <line x1={padL} x2={W - padR} y1={sy(v)} y2={sy(v)} className="tc-grid" />
          <text x={padL - 8} y={sy(v) + 4} className="tc-ytick">
            {v}
          </text>
        </g>
      ))}

      <path d={toPath(avg)} className="tc-avg" />
      <path d={toPath(current)} className="tc-current" />

      {!mini &&
        MONTHS.map((m, i) => (
          <text
            key={m}
            x={sx((i * (current.length - 1)) / (MONTHS.length - 1), current.length)}
            y={H - 12}
            className="tc-xtick"
          >
            {m}
          </text>
        ))}
      {mini && (
        <>
          <text x={padL} y={H - 6} className="tc-xtick" style={{ textAnchor: "start" }}>
            Jun
          </text>
          <text x={W - padR} y={H - 6} className="tc-xtick" style={{ textAnchor: "end" }}>
            May
          </text>
        </>
      )}
    </svg>
  );
}
