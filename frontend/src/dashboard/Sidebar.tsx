import type { ComponentType } from "react";
import {
  ActivityIcon,
  BellIcon,
  DatabaseIcon,
  DocIcon,
  GemIcon,
  GlobeIcon,
  GridIcon,
  HomeIcon,
  SettingsIcon,
  SparklesIcon,
} from "../icons";

type Item = { label: string; icon: ComponentType<{ width?: number; height?: number }> };

const PRIMARY: Item[] = [
  { label: "Overview", icon: HomeIcon },
  { label: "Trend Dashboard", icon: ActivityIcon },
  { label: "Categories", icon: GridIcon },
  { label: "Markets", icon: GlobeIcon },
  { label: "Reports", icon: DocIcon },
  { label: "Alerts", icon: BellIcon },
];

const SECONDARY: Item[] = [
  { label: "AI Explanation", icon: SparklesIcon },
  { label: "Data Sources", icon: DatabaseIcon },
  { label: "Settings", icon: SettingsIcon },
];

const ACTIVE = "Overview";

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="sidebar-nav" aria-label="Main navigation">
      <ul className="nav-list">
        {PRIMARY.map(({ label, icon: Icon }) => (
          <li key={label}>
            <button
              className={`nav-item ${label === ACTIVE ? "nav-item-active" : ""}`}
              onClick={onNavigate}
            >
              <Icon width={20} height={20} />
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="nav-divider" />

      <ul className="nav-list">
        {SECONDARY.map(({ label, icon: Icon }) => (
          <li key={label}>
            <button className="nav-item" onClick={onNavigate}>
              <Icon width={20} height={20} />
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="upgrade-card">
        <GemIcon width={20} height={20} />
        <div>
          <div className="upgrade-title">Upgrade Plan</div>
          <div className="upgrade-sub">Unlock advanced insights</div>
        </div>
      </div>
    </nav>
  );
}
