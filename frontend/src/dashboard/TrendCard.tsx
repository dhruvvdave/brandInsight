import type { Trend } from "../data";
import SourceBreakdown from "../SourceBreakdown";
import { SparklesIcon, TrendDownIcon, TrendUpIcon } from "../icons";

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

      <h3 className="tcard-name">{trend.name}</h3>
      <p className="tcard-desc">{trend.description}</p>

      <div className="tcard-flavours">
        {trend.flavours.slice(0, 5).map((f) => (
          <span className="flavour-chip" key={f}>
            {f}
          </span>
        ))}
        {trend.flavours.length > 5 && (
          <span className="flavour-more">+{trend.flavours.length - 5} more</span>
        )}
      </div>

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

      <div className="tcard-sources">
        <div className="tcard-sources-title">Where the data comes from</div>
        <SourceBreakdown data={trend.sources} />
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
