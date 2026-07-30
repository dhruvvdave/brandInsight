import type { ComponentType } from "react";
import type { ProductIdea } from "../productData";
import { buildFeasibility, type FeasKey } from "../feasibilityData";
import {
  ClockIcon,
  DollarIcon,
  FactoryIcon,
  HeartIcon,
  ShieldIcon,
  TruckIcon,
} from "../icons";

const ICONS: Record<FeasKey, ComponentType<{ width?: number; height?: number }>> = {
  manufacturing: FactoryIcon,
  supply: TruckIcon,
  cost: DollarIcon,
  safety: ShieldIcon,
  brand: HeartIcon,
  shelf: ClockIcon,
};

interface Props {
  item: ProductIdea;
  trendName: string;
  onBackToTrend: () => void;
  onBackToDashboard: () => void;
}

export default function ProductDetail({
  item,
  trendName,
  onBackToTrend,
  onBackToDashboard,
}: Props) {
  const sections = buildFeasibility(item);

  return (
    <main className="dash-main detail">
      <nav className="breadcrumb">
        <button onClick={onBackToDashboard}>Trend Dashboard</button>
        <span>/</span>
        <button onClick={onBackToTrend}>{trendName}</button>
        <span>/</span>
        <span className="breadcrumb-current">{item.name}</span>
      </nav>

      {/* Header */}
      <div className="detail-head">
        <div className="detail-head-left">
          <div>
            <div className="detail-title-row">
              <h1>{item.name}</h1>
              <span className="status-badge badge-green-soft">{item.tag}</span>
            </div>
            <p className="detail-desc">{item.desc}</p>
            <div className="detail-flavours">
              <span className="flavours-label">Ingredients:</span>
              {item.ingredients.map((ing) => (
                <span className="flavour-chip" key={ing}>
                  {ing}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Feasibility sections */}
      <div className="feas-grid">
        {sections.map((s) => {
          const Icon = ICONS[s.key];
          return (
            <section className={`feas-card feas-${s.band}`} key={s.key}>
              <div className="feas-head">
                <span className="feas-icon">
                  <Icon width={20} height={20} />
                </span>
                <h2>{s.title}</h2>
                <span className={`feas-rating rating-${s.band}`}>{s.rating}</span>
              </div>

              <div className="feas-score-row">
                <div className="feas-bar">
                  <span style={{ width: `${s.score}%` }} className={`bar-${s.band}`} />
                </div>
                <span className="feas-score">{s.score}/100</span>
              </div>

              <p className="feas-summary">{s.summary}</p>
              <ul className="feas-points">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
