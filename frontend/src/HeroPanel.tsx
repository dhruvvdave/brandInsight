import {
  InfoIcon,
  PieIcon,
  TrendUpIcon,
  TrophyIcon,
} from "./icons";

const MONTHS = [
  "Jun", "Jul", "Aug", "Sep", "Oct", "Nov",
  "Dec", "Jan", "Feb", "Mar", "Apr", "May",
];

// Chart geometry (viewBox 0 0 760 240). y is inverted: value 100 -> top.
const CHART = { w: 760, h: 240, padL: 44, padR: 20, padT: 16, padB: 40 };

function scaleX(i: number, n: number) {
  const usable = CHART.w - CHART.padL - CHART.padR;
  return CHART.padL + (usable * i) / (n - 1);
}
function scaleY(v: number) {
  const usable = CHART.h - CHART.padT - CHART.padB;
  return CHART.padT + usable * (1 - v / 100);
}

// Jagged rising "current trend" and mostly-flat "12M avg".
const CURRENT = [14, 22, 20, 30, 34, 45, 40, 52, 48, 58, 55, 66, 62, 74, 70, 82, 78, 90, 88, 100];
const AVG = [24, 25, 24, 26, 27, 28, 27, 26, 28, 30, 29, 30, 31, 33, 34, 33, 35, 37, 40, 42];

function toPath(vals: number[]) {
  return vals
    .map((v, i) => `${i === 0 ? "M" : "L"} ${scaleX(i, vals.length).toFixed(1)} ${scaleY(v).toFixed(1)}`)
    .join(" ");
}

export default function HeroPanel() {
  return (
    <section className="hero">
      <h1 className="hero-title">
        <span className="hero-title-dark">Data-driven insights.</span>
        <br />
        <span className="hero-title-green">Stronger bakery decisions.</span>
      </h1>
      <p className="hero-sub">
        Track trends, uncover opportunities, and grow with confidence.
      </p>

      {/* Floating growth badge */}
      <div className="growth-badge">
        <span className="growth-badge-icon">
          <TrendUpIcon width={18} height={18} />
        </span>
        <div>
          <div className="growth-badge-label">Growth</div>
          <div className="growth-badge-value">
            +68.4% <TrendUpIcon width={16} height={16} />
          </div>
          <div className="growth-badge-note">vs last 12 months</div>
        </div>
      </div>

      {/* Chart card */}
      <div className="chart-card">
        <div className="chart-head">
          <div className="chart-title">
            Interest Over Time <InfoIcon className="chart-info" />
          </div>
          <div className="momentum-pill">
            <TrendUpIcon width={15} height={15} /> Strong Momentum
          </div>
        </div>

        <div className="chart-legend">
          <span className="legend-item">
            <span className="legend-line legend-current" /> Current Trend
          </span>
          <span className="legend-item">
            <span className="legend-line legend-avg" /> 12M Avg
          </span>
        </div>

        <svg
          className="chart-svg"
          viewBox={`0 0 ${CHART.w} ${CHART.h}`}
          preserveAspectRatio="none"
          role="img"
          aria-label="Interest over time line chart"
        >
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={v}>
              <line
                x1={CHART.padL}
                x2={CHART.w - CHART.padR}
                y1={scaleY(v)}
                y2={scaleY(v)}
                className="chart-grid"
              />
              <text x={CHART.padL - 10} y={scaleY(v) + 4} className="chart-ytick">
                {v}
              </text>
            </g>
          ))}

          <path d={toPath(AVG)} className="chart-avg-line" />
          <path d={toPath(CURRENT)} className="chart-current-line" />

          {MONTHS.map((m, i) => (
            <text
              key={m}
              x={scaleX(i * (CURRENT.length - 1) / (MONTHS.length - 1), CURRENT.length)}
              y={CHART.h - 12}
              className="chart-xtick"
            >
              {m}
            </text>
          ))}
        </svg>
      </div>

      {/* Bottom cards */}
      <div className="stat-cards">
        <div className="stat-card">
          <span className="stat-icon stat-icon-green">
            <TrophyIcon width={20} height={20} />
          </span>
          <div>
            <div className="stat-card-title">Top Opportunity</div>
            <div className="stat-card-text">Highest growth with low saturation</div>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon stat-icon-red">
            <PieIcon width={20} height={20} />
          </span>
          <div>
            <div className="stat-card-title">Market Saturated</div>
            <div className="stat-card-text">
              High competition with limited growth potential
            </div>
          </div>
        </div>

        <div className="stat-card score-card">
          <div className="score-title">Trend Score</div>
          <div className="score-value">
            78 <span className="score-max">/100</span>
          </div>
          <div className="score-bar">
            <span style={{ width: "78%" }} />
          </div>
          <div className="score-strong">Strong</div>
          <div className="score-note">vs last 12 months</div>
        </div>
      </div>
    </section>
  );
}
