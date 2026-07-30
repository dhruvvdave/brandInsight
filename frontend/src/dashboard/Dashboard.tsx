import { useState } from "react";
import {
  REGIONS,
  TRENDS,
  TREND_TYPES,
  type Region,
  type TrendType,
} from "../data";
import { getDisplayName, getInitials, getUserEmail } from "../auth";
import {
  ActivityIcon,
  CalendarIcon,
  DownloadIcon,
  GlobeIcon,
  PlayIcon,
  RefreshIcon,
  TagIcon,
} from "../icons";
import type { ProductIdea } from "../productData";
import AiPanel from "./AiPanel";
import ProductDetail from "./ProductDetail";
import Topbar from "./Topbar";
import TrendCard from "./TrendCard";
import TrendDetail from "./TrendDetail";

export default function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [aiOpen, setAiOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(TRENDS[0].id);
  const [detailId, setDetailId] = useState<number | null>(null); // null = overview
  const [product, setProduct] = useState<{ item: ProductIdea; trendName: string } | null>(
    null
  );
  const [analyzing, setAnalyzing] = useState(false);
  const [updatedLabel, setUpdatedLabel] = useState("15 minutes ago");
  const [region, setRegion] = useState<Region>("Global");
  const [types, setTypes] = useState<Set<TrendType>>(new Set(TREND_TYPES));

  const toggleType = (t: TrendType) =>
    setTypes((prev) => {
      const next = new Set(prev);
      next.has(t) ? next.delete(t) : next.add(t);
      // never allow an empty selection — re-select all instead
      return next.size ? next : new Set(TREND_TYPES);
    });

  const selected = TRENDS.find((t) => t.id === selectedId) ?? TRENDS[0];
  const detailTrend = TRENDS.find((t) => t.id === detailId) ?? null;
  // Region has no real data, so it only re-orders the list (different trends on
  // top per region) rather than filtering. Type chips are the real filter.
  const REGION_SEED: Record<Region, number> = { Global: 1, National: 2, Local: 3 };
  // Bit-mixing hash so each region produces a genuinely different permutation.
  const orderKey = (id: number, seed: number) => {
    let h = (Math.imul(id, 2654435761) ^ Math.imul(seed, 40503)) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    h ^= h >>> 13;
    return h >>> 0;
  };
  const visibleTrends = TRENDS.filter((t) => types.has(t.trendType))
    .slice()
    .sort(
      (a, b) => orderKey(a.id, REGION_SEED[region]) - orderKey(b.id, REGION_SEED[region])
    );

  const userName = getDisplayName();
  const userEmail = getUserEmail() ?? "";
  const initials = getInitials();

  const openAiFor = (id: number) => {
    setSelectedId(id);
    setAiOpen(true);
  };

  const scrollTop = () => document.querySelector(".dash-main")?.scrollTo({ top: 0 });

  const openDetail = (id: number) => {
    setSelectedId(id);
    setDetailId(id);
    setProduct(null);
    scrollTop();
  };

  const openProduct = (item: ProductIdea) => {
    if (detailTrend) setProduct({ item, trendName: detailTrend.name });
    scrollTop();
  };

  const runAnalysis = () => {
    if (analyzing) return;
    setAnalyzing(true);
    window.setTimeout(() => {
      setAnalyzing(false);
      setUpdatedLabel("just now");
    }, 1400);
  };

  return (
    <div className="dash">
      <Topbar
        name={userName}
        email={userEmail}
        initials={initials}
        onToggleAi={() => setAiOpen((v) => !v)}
        onLogout={onLogout}
      />

      <div className="dash-body">
        {product ? (
          <ProductDetail
            item={product.item}
            trendName={product.trendName}
            onBackToTrend={() => setProduct(null)}
            onBackToDashboard={() => {
              setProduct(null);
              setDetailId(null);
            }}
          />
        ) : detailTrend ? (
          <TrendDetail
            trend={detailTrend}
            onBack={() => setDetailId(null)}
            onExplain={() => openAiFor(detailTrend.id)}
            onOpenProduct={openProduct}
          />
        ) : (
        <main className="dash-main">
          <div className="page-head">
            <div className="page-head-left">
              <span className="page-head-icon">
                <ActivityIcon width={24} height={24} />
              </span>
              <div>
                <p className="page-welcome">Welcome {userName} 👋</p>
                <h1 className="page-title">Trend Overview</h1>
                <p className="page-sub">
                  Real-time analysis of bakery trends and market potential
                </p>
              </div>
            </div>
            <div className="page-head-actions">
              <div className="action-row">
                <button className="export-btn">
                  <DownloadIcon width={18} height={18} /> Export Report
                </button>
                <button className="run-btn" onClick={runAnalysis} disabled={analyzing}>
                  <PlayIcon width={18} height={18} />
                  {analyzing ? "Analyzing…" : "Run Analysis Manually"}
                </button>
              </div>
              <span className="run-note">
                <CalendarIcon width={14} height={14} />
                {analyzing
                  ? "Refreshing all sources…"
                  : "Updates automatically every day — or run it now"}
              </span>
            </div>
          </div>

          {/* Region filter */}
          <div className="region-filter">
            <span className="region-key">
              <GlobeIcon width={18} height={18} /> Region
            </span>
            <div className="region-options">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  className={`region-pill ${r === region ? "region-pill-active" : ""}`}
                  onClick={() => setRegion(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Trend type filter (multi-select) */}
          <div className="region-filter type-filter">
            <span className="region-key">
              <TagIcon width={18} height={18} /> Trend Types
            </span>
            <div className="type-chips">
              {TREND_TYPES.map((t) => (
                <button
                  key={t}
                  className={`type-chip ${types.has(t) ? "type-chip-active" : ""}`}
                  onClick={() => toggleType(t)}
                  aria-pressed={types.has(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="cards-header">
            <h2>Trending Now</h2>
            <span className="cards-hint">
              {visibleTrends.length} trends · ordered for {region}
            </span>
          </div>

          {/* Two-per-row grid */}
          {visibleTrends.length ? (
            <div className="card-grid">
              {visibleTrends.map((trend, i) => (
                <TrendCard
                  key={trend.id}
                  trend={trend}
                  rank={i + 1}
                  selected={trend.id === selectedId}
                  onSelect={() => openDetail(trend.id)}
                  onExplain={() => openAiFor(trend.id)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No trends match the selected types. Enable more trend types to see
              results.
            </div>
          )}

          <div className="dash-footer">
            <RefreshIcon width={15} height={15} /> Data updated {updatedLabel} · refreshes
            daily
          </div>
        </main>
        )}

        {/* Right AI rail */}
        {aiOpen && (
          <>
            <div className="scrim scrim-ai" onClick={() => setAiOpen(false)} />
            <AiPanel trend={selected} onClose={() => setAiOpen(false)} />
          </>
        )}
      </div>
    </div>
  );
}
