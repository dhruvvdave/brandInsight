import type { Trend } from "../data";
import { buildExtensions, buildInnovations, type ProductIdea } from "../productData";
import {
  DownloadIcon,
  LayersIcon,
  MoreVerticalIcon,
  SparklesIcon,
  StarIcon,
} from "../icons";

const STATUS_CLASS: Record<Trend["status"], string> = {
  "High Potential": "badge-green-soft",
  Emerging: "badge-green-soft",
  Maturing: "badge-amber",
  Saturated: "badge-red",
};

function ProductCard({ item, onOpen }: { item: ProductIdea; onOpen: () => void }) {
  return (
    <article
      className="product-card"
      onClick={onOpen}
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen()}
    >
      <div className="product-thumb" aria-hidden>
        {item.emoji}
      </div>
      <span className="product-tag">{item.tag}</span>
      <h3 className="product-name">{item.name}</h3>
      <p className="product-desc">{item.desc}</p>
      <div className="product-ingredients">
        <span className="ingredients-label">Ingredients</span>
        <div className="ingredient-chips">
          {item.ingredients.map((ing) => (
            <span className="ingredient-chip" key={ing}>
              {ing}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

interface Props {
  trend: Trend;
  onBack: () => void;
  onExplain: () => void;
  onOpenProduct: (item: ProductIdea) => void;
}

export default function TrendDetail({ trend, onBack, onExplain, onOpenProduct }: Props) {
  const extensions = buildExtensions(trend);
  const innovations = buildInnovations(trend);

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
          <div>
            <div className="detail-title-row">
              <h1>{trend.name}</h1>
              <span className={`status-badge ${STATUS_CLASS[trend.status]}`}>
                {trend.status}
              </span>
              <span className="detail-type-tag">{trend.trendType}</span>
            </div>
            <p className="detail-desc">{trend.description}</p>
            <div className="detail-flavours">
              <span className="flavours-label">Flavours:</span>
              {trend.flavours.map((f) => (
                <span className="flavour-chip" key={f}>
                  {f}
                </span>
              ))}
            </div>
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

      {/* Product Extensions */}
      <section className="product-section">
        <div className="section-head">
          <span className="section-head-icon">
            <LayersIcon width={20} height={20} />
          </span>
          <div>
            <h2>Product Extensions</h2>
            <p>Apply this trend to products you already make</p>
          </div>
        </div>
        <div className="product-rail">
          {extensions.map((item) => (
            <ProductCard key={item.name} item={item} onOpen={() => onOpenProduct(item)} />
          ))}
        </div>
      </section>

      {/* Product Innovation */}
      <section className="product-section">
        <div className="section-head">
          <span className="section-head-icon">
            <SparklesIcon width={20} height={20} />
          </span>
          <div>
            <h2>Product Innovation</h2>
            <p>New bakery concepts built around this trend</p>
          </div>
        </div>
        <div className="product-rail">
          {innovations.map((item) => (
            <ProductCard key={item.name} item={item} onOpen={() => onOpenProduct(item)} />
          ))}
        </div>
      </section>

      <button className="explain-btn detail-explain" onClick={onExplain}>
        <SparklesIcon width={16} height={16} /> Explain this trend with AI
      </button>
    </main>
  );
}
