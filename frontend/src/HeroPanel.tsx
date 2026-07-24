import { TargetIcon, TrendUpIcon } from "./icons";

const MONTHS = [
  "Jun", "Jul", "Aug", "Sep", "Oct", "Nov",
  "Dec", "Jan", "Feb", "Mar", "Apr", "May",
];

// 12 monthly points — jagged rising current trend, gentle red 12M average.
const CURRENT = [15, 27, 24, 45, 40, 55, 52, 66, 63, 78, 88, 104];
const AVG = [26, 24, 27, 25, 28, 30, 29, 32, 34, 33, 38, 42];

const W = 760;
const H = 300;
const PAD = { l: 52, r: 28, t: 28, b: 48 };
const DMAX = 112;
const MARKERS = [3, 8]; // Sep, Feb

const sx = (i: number) => PAD.l + ((W - PAD.l - PAD.r) * i) / (CURRENT.length - 1);
const sy = (v: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / DMAX);
const pctL = (x: number) => `${(x / W) * 100}%`;
const pctT = (y: number) => `${(y / H) * 100}%`;

const toPath = (vals: number[]) =>
  vals.map((v, i) => `${i === 0 ? "M" : "L"} ${sx(i).toFixed(1)} ${sy(v).toFixed(1)}`).join(" ");

export default function HeroPanel() {
  const baseY = sy(0);
  const ex = sx(CURRENT.length - 1);
  const ey = sy(CURRENT[CURRENT.length - 1]);

  return (
    <section className="hero">
      <h1 className="hero-title">
        <span className="hero-title-light">Turn bakery data into</span>
        <br />
        <span className="hero-title-green">confident decisions</span>
        <span className="hero-title-dot">.</span>
      </h1>
      <p className="hero-sub">Real insights. Stronger growth.</p>

      <div className="chart-card">
        <div className="chart-head">
          <div className="chart-title">Interest Over Time</div>
        </div>

        <div className="chart-legend">
          <span className="legend-item">
            <span className="legend-line legend-current" /> Current Trend
          </span>
          <span className="legend-item">
            <span className="legend-line legend-avg" /> 12M Avg
          </span>
        </div>

        <div className="chart-plot">
          <svg
            className="chart-svg"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            role="img"
            aria-label="Interest over time line chart"
          >
            {[0, 25, 50, 75, 100].map((v) => (
              <g key={v}>
                <line x1={PAD.l} x2={W - PAD.r} y1={sy(v)} y2={sy(v)} className="chart-grid" />
                <text x={PAD.l - 12} y={sy(v) + 4} className="chart-ytick">
                  {v}
                </text>
              </g>
            ))}

            {/* vertical dashed marker lines */}
            {MARKERS.map((m) => (
              <line
                key={m}
                x1={sx(m)}
                x2={sx(m)}
                y1={sy(CURRENT[m])}
                y2={baseY}
                className="chart-marker-line"
              />
            ))}

            <path d={toPath(AVG)} className="chart-avg-line" />
            <path d={toPath(CURRENT)} className="chart-current-line" />

            {MONTHS.map((m, i) => (
              <text key={m} x={sx(i)} y={H - 16} className="chart-xtick">
                {m}
              </text>
            ))}
          </svg>

          {/* HTML overlays stay perfectly circular regardless of svg stretch */}
          {MARKERS.map((m) => (
            <span
              key={m}
              className="chart-marker"
              style={{ left: pctL(sx(m)), top: pctT(sy(CURRENT[m])) }}
            />
          ))}
          <span className="chart-endpoint" style={{ left: pctL(ex), top: pctT(ey) }} />
        </div>
      </div>

      <div className="hero-stats">
        <div className="hero-stat">
          <span className="hero-stat-icon">
            <TrendUpIcon width={20} height={20} />
          </span>
          <div>
            <div className="hero-stat-title">Trend Acceleration</div>
            <div className="hero-stat-text">Interest is up 68.4% vs last 12 months.</div>
          </div>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-icon">
            <TargetIcon width={20} height={20} />
          </span>
          <div>
            <div className="hero-stat-title">Low Saturation</div>
            <div className="hero-stat-text">
              Market saturation remains low. Whitespace opportunity ahead.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
