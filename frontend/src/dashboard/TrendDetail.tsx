import type { Trend } from "../data";
import { buildDetail, type PlantLine } from "../detailData";
import TrendChart from "../TrendChart";
import {
  AlertTriangleIcon,
  BarChartIcon,
  CalendarIcon,
  CheckCircleIcon,
  DollarIcon,
  DownloadIcon,
  FactoryIcon,
  GlobeIcon,
  InfoIcon,
  MoreVerticalIcon,
  PieIcon,
  SnowflakeIcon,
  SparklesIcon,
  StarIcon,
  TrendDownIcon,
  TrendUpIcon,
  TrophyIcon,
} from "../icons";

const STATUS_CLASS: Record<Trend["status"], string> = {
  "High Potential": "badge-green-soft",
  Emerging: "badge-green-soft",
  Maturing: "badge-amber",
  Saturated: "badge-red",
};

const LINE_ICON = { laminated: BarChartIcon, filled: GlobeIcon, frozen: SnowflakeIcon };
const FIT_CLASS: Record<PlantLine["fit"], string> = {
  "Best Fit": "fit-best",
  "Good Fit": "fit-good",
  "Moderate Fit": "fit-mod",
};
const RECO_ICON = {
  growth: TrendUpIcon,
  saturation: PieIcon,
  ops: FactoryIcon,
  returns: DollarIcon,
};

function Gauge({ value, level }: { value: number; level: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const filled = (value / 100) * c;
  const color = value < 45 ? "#5a9e2f" : value < 65 ? "#b7791f" : "#e5484d";
  return (
    <div className="gauge">
      <svg viewBox="0 0 130 130" width="130" height="130">
        <circle cx="65" cy="65" r={r} className="gauge-track" />
        <circle
          cx="65"
          cy="65"
          r={r}
          className="gauge-fill"
          stroke={color}
          strokeDasharray={`${filled} ${c}`}
          transform="rotate(-90 65 65)"
        />
      </svg>
      <div className="gauge-center">
        <div className="gauge-value">{value}%</div>
        <div className="gauge-label">Saturation</div>
      </div>
      <div className="gauge-level" style={{ color }}>
        {level}
      </div>
    </div>
  );
}

interface Props {
  trend: Trend;
  onBack: () => void;
  onExplain: () => void;
}

export default function TrendDetail({ trend, onBack, onExplain }: Props) {
  const d = buildDetail(trend);
  const up = trend.growth >= 0;

  return (
    <main className="dash-main detail">
      <nav className="breadcrumb">
        <button onClick={onBack}>Trend Dashboard</button>
        <span>/</span>
        <span className="breadcrumb-current">{trend.name}</span>
      </nav>

      {/* Header */}
      <div className="detail-head">
        <div className="detail-head-left">
          <div className="detail-thumb" aria-hidden>
            {trend.emoji}
          </div>
          <div>
            <div className="detail-title-row">
              <h1>{trend.name}</h1>
              <span className={`status-badge ${STATUS_CLASS[trend.status]}`}>
                {trend.status}
              </span>
            </div>
            <p className="detail-desc">{trend.description}</p>
          </div>
        </div>
        <div className="detail-actions">
          <button className="export-btn">
            <DownloadIcon width={18} height={18} /> Export Report
          </button>
          <button className="export-btn">
            <StarIcon width={18} height={18} /> Add to Watchlist
          </button>
          <button className="icon-btn" aria-label="More">
            <MoreVerticalIcon width={20} height={20} />
          </button>
        </div>
      </div>

      {/* Stat tiles */}
      <div className="stat-tiles">
        <div className="stat-tile">
          <span className="stat-tile-icon green">
            <TrendUpIcon width={22} height={22} />
          </span>
          <div>
            <div className="stat-tile-label">Growth</div>
            <div className={`stat-tile-value ${up ? "metric-up" : "metric-down"}`}>
              {up ? "+" : ""}
              {trend.growth}%{" "}
              {up ? <TrendUpIcon width={18} height={18} /> : <TrendDownIcon width={18} height={18} />}
            </div>
            <div className="stat-tile-note">vs prior 12 months</div>
          </div>
        </div>
        <div className="stat-tile">
          <span className="stat-tile-icon green">
            <PieIcon width={22} height={22} />
          </span>
          <div>
            <div className="stat-tile-label">Saturation</div>
            <div className="stat-tile-value">{trend.saturation}%</div>
            <div className="stat-tile-note">{trend.satLevel}</div>
          </div>
        </div>
        <div className="stat-tile">
          <span className="stat-tile-icon green">
            <TrophyIcon width={22} height={22} />
          </span>
          <div>
            <div className="stat-tile-label">Opportunity Score</div>
            <div className="stat-tile-value">
              {d.opportunityScore}
              <span className="stat-tile-max">/100</span>
            </div>
            <div className="stat-tile-note">{d.opportunityLabel}</div>
          </div>
        </div>
        <div className="stat-tile">
          <span className="stat-tile-icon green">
            <CalendarIcon width={22} height={22} />
          </span>
          <div>
            <div className="stat-tile-label">Estimated Launch Window</div>
            <div className="stat-tile-value">{d.launchWindow}</div>
            <div className="stat-tile-note">{d.launchLabel}</div>
          </div>
        </div>
      </div>

      {/* Chart + Saturation why */}
      <div className="detail-row detail-row-2">
        <div className="chart-card detail-chart">
          <div className="chart-head">
            <div className="chart-title">
              Growth Over Time <InfoIcon className="chart-info" />
            </div>
            <div className="momentum-pill">
              <TrendUpIcon width={15} height={15} /> {trend.momentum}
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
          <TrendChart current={trend.current} avg={trend.avg} variant="full" />
        </div>

        <div className="panel sat-why">
          <div className="panel-head">
            <h2>Saturation &amp; Why</h2>
            <p className="sat-why-blurb">{d.saturationBlurb}</p>
          </div>
          <div className="sat-why-body">
            <Gauge value={trend.saturation} level={trend.satLevel} />
            <ul className="reason-list">
              {d.saturationReasons.map((r) => (
                <li key={r.text} className={r.positive ? "reason-pos" : "reason-neg"}>
                  {r.positive ? (
                    <CheckCircleIcon width={18} height={18} />
                  ) : (
                    <AlertTriangleIcon width={18} height={18} />
                  )}
                  {r.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Plant lines / Cost / Risks */}
      <div className="detail-row detail-row-3">
        <div className="panel">
          <h2>Plant Lines That Could Run It</h2>
          <div className="plant-lines">
            {d.plantLines.map((line) => {
              const Icon = LINE_ICON[line.icon];
              return (
                <div className="plant-line" key={line.name}>
                  <span className="plant-line-icon">
                    <Icon width={20} height={20} />
                  </span>
                  <div className="plant-line-name">{line.name}</div>
                  <span className={`fit-badge ${FIT_CLASS[line.fit]}`}>{line.fit}</span>
                  <p className="plant-line-desc">{line.desc}</p>
                  <div className="plant-line-foot">
                    <div>
                      <div className="pl-label">Throughput</div>
                      <div
                        className={`pl-value ${
                          line.throughput === "High" ? "metric-up" : "pl-med"
                        }`}
                      >
                        {line.throughput}
                      </div>
                    </div>
                    <div>
                      <div className="pl-label">Status</div>
                      <div className={`pl-status ${line.statusOk ? "ok" : "warn"}`}>
                        {line.statusOk ? (
                          <CheckCircleIcon width={15} height={15} />
                        ) : (
                          <AlertTriangleIcon width={15} height={15} />
                        )}
                        {line.status}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="panel cost-panel">
          <h2>
            Development &amp; Release Cost <InfoIcon width={15} height={15} />
          </h2>
          <ul className="cost-list">
            {d.costs.map((c) => (
              <li key={c.label}>
                <span className="cost-dot" />
                <span className="cost-label">{c.label}</span>
                <span className="cost-amount">${c.amount}K</span>
              </li>
            ))}
          </ul>
          <div className="cost-bar">
            {d.costs.map((c, i) => (
              <span
                key={c.label}
                style={{ flex: c.amount, opacity: 0.55 + i * 0.09 }}
              />
            ))}
          </div>
          <div className="cost-total">
            <span>Estimated Total</span>
            <span className="cost-total-value">${d.totalCost}K</span>
          </div>
        </div>

        <div className="panel risk-panel">
          <h2>
            <AlertTriangleIcon width={18} height={18} /> Downsides / Risks
          </h2>
          <ul className="risk-list">
            {d.risks.map((r) => (
              <li key={r}>
                <span className="risk-dot" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommendation */}
      <div className={`reco ${d.recommendation.positive ? "reco-pos" : "reco-neg"}`}>
        <div className="reco-left">
          <span className="reco-icon">
            <TrophyIcon width={26} height={26} />
          </span>
          <div>
            <div className="reco-title-row">
              <h2>Recommendation</h2>
              <span className={`status-badge ${d.recommendation.positive ? "badge-green" : "badge-amber"}`}>
                {d.recommendation.verdict}
              </span>
            </div>
            <p className="reco-text">{d.recommendation.text}</p>
          </div>
        </div>
        <div className="reco-reasons">
          {d.recommendation.reasons.map((r) => {
            const Icon = RECO_ICON[r.icon];
            return (
              <div className="reco-reason" key={r.title}>
                <Icon width={22} height={22} />
                <div className="reco-reason-title">{r.title}</div>
                <div className="reco-reason-text">{r.text}</div>
              </div>
            );
          })}
        </div>
      </div>

      <button className="explain-btn detail-explain" onClick={onExplain}>
        <SparklesIcon width={16} height={16} /> Explain this trend with AI
      </button>
    </main>
  );
}
