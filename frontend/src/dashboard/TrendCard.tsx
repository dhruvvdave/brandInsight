import type { Trend } from "../data";
import TrendChart from "../TrendChart";
import {
  InfoIcon,
  SparklesIcon,
  TrendDownIcon,
  TrendUpIcon,
} from "../icons";

const STATUS_CLASS: Record<Trend["status"], string> = {
  "High Potential": "badge-green",
  Emerging: "badge-green-soft",
  Maturing: "badge-amber",
  Saturated: "badge-red",
};

const SAT_CLASS: Record<Trend["satLevel"], string> = {
  Low: "sat-low",
  Medium: "sat-med",
  High: "sat-high",
  "Very High": "sat-vhigh",
};

interface Props {
  trend: Trend;
  rank: number;
  selected: boolean;
  onSelect: () => void;
  onExplain: () => void;
}

export default function TrendCard({ trend, rank, selected, onSelect, onExplain }: Props) {
  const up = trend.growth >= 0;

  return (
    <article
      className={`trend-card ${selected ? "trend-card-selected" : ""}`}
      onClick={onSelect}
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect()}
    >
      <div className="tcard-top">
        <span className="rank-badge">{rank}</span>
        <span className={`status-badge ${STATUS_CLASS[trend.status]}`}>
          {trend.status}
        </span>
      </div>

      <div className="tcard-thumb" aria-hidden>
        <span>{trend.emoji}</span>
      </div>

      <h3 className="tcard-name">{trend.name}</h3>
      <p className="tcard-desc">{trend.description}</p>

      <div className="tcard-metrics">
        <div>
          <div className="metric-label">Growth</div>
          <div className={`metric-value ${up ? "metric-up" : "metric-down"}`}>
            {up ? "+" : ""}
            {trend.growth}%
            {up ? <TrendUpIcon width={16} height={16} /> : <TrendDownIcon width={16} height={16} />}
          </div>
        </div>
        <div>
          <div className="metric-label">Saturation</div>
          <div className="metric-value">
            {trend.saturation}%
            <span className={`sat-tag ${SAT_CLASS[trend.satLevel]}`}>
              {trend.satLevel}
            </span>
          </div>
        </div>
      </div>

      <div className="tcard-chart">
        <div className="tcard-chart-head">
          <span className="tcard-chart-title">
            Interest Over Time <InfoIcon width={13} height={13} />
          </span>
          <span className="tcard-momentum">{trend.momentum}</span>
        </div>
        <TrendChart current={trend.current} avg={trend.avg} variant="mini" />
      </div>

      <button
        className="explain-btn"
        onClick={(e) => {
          e.stopPropagation();
          onExplain();
        }}
      >
        <SparklesIcon width={16} height={16} /> Explain with AI
      </button>
    </article>
  );
}
