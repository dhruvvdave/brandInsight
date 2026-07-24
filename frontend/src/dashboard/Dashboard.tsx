import { useState } from "react";
import { TRENDS } from "../data";
import { getDisplayName, getInitials, getUserEmail } from "../auth";
import { ActivityIcon, DownloadIcon, RefreshIcon } from "../icons";
import AiPanel from "./AiPanel";
import FilterBar from "./FilterBar";
import Topbar from "./Topbar";
import TrendCard from "./TrendCard";
import TrendDetail from "./TrendDetail";

export default function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [aiOpen, setAiOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(TRENDS[0].id);
  const [detailId, setDetailId] = useState<number | null>(null); // null = overview

  const selected = TRENDS.find((t) => t.id === selectedId) ?? TRENDS[0];
  const detailTrend = TRENDS.find((t) => t.id === detailId) ?? null;

  const userName = getDisplayName();
  const userEmail = getUserEmail() ?? "";
  const initials = getInitials();

  const openAiFor = (id: number) => {
    setSelectedId(id);
    setAiOpen(true);
  };

  const openDetail = (id: number) => {
    setSelectedId(id);
    setDetailId(id);
    // jump back to the top of the scroll area on navigation
    document.querySelector(".dash-main")?.scrollTo({ top: 0 });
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
        {detailTrend ? (
          <TrendDetail
            trend={detailTrend}
            onBack={() => setDetailId(null)}
            onExplain={() => openAiFor(detailTrend.id)}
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
            <button className="export-btn">
              <DownloadIcon width={18} height={18} /> Export Report
            </button>
          </div>

          <FilterBar />

          <div className="cards-header">
            <h2>Trending Now</h2>
            <span className="cards-hint">Scroll horizontally to explore →</span>
          </div>

          {/* Horizontal-only card rail */}
          <div className="card-rail" role="list">
            {TRENDS.map((trend, i) => (
              <div role="listitem" key={trend.id}>
                <TrendCard
                  trend={trend}
                  rank={i + 1}
                  selected={trend.id === selectedId}
                  onSelect={() => openDetail(trend.id)}
                  onExplain={() => openAiFor(trend.id)}
                />
              </div>
            ))}
          </div>

          <div className="dash-footer">
            <RefreshIcon width={15} height={15} /> Data updated 15 minutes ago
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
