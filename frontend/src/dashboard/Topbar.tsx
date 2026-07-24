import FgfLogo from "../FgfLogo";
import {
  BellIcon,
  ChevronDownIcon,
  HelpIcon,
  SparklesIcon,
} from "../icons";

interface Props {
  name: string;
  email: string;
  initials: string;
  onToggleAi: () => void;
  onLogout: () => void;
}

export default function Topbar({
  name,
  email,
  initials,
  onToggleAi,
  onLogout,
}: Props) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <FgfLogo size={36} />
        <span className="topbar-brand">BakeryInsight</span>
      </div>

      <div className="topbar-right">
        <button className="icon-btn ai-btn" onClick={onToggleAi} aria-label="AI assistant">
          <SparklesIcon width={20} height={20} />
        </button>
        <button className="icon-btn" aria-label="Notifications">
          <BellIcon width={20} height={20} />
        </button>
        <button className="icon-btn hide-sm" aria-label="Help">
          <HelpIcon width={20} height={20} />
        </button>

        <button className="profile" onClick={onLogout} title="Sign out">
          <span className="avatar">{initials}</span>
          <span className="profile-meta hide-sm">
            <span className="profile-name">Welcome {name}</span>
            <span className="profile-role">{email}</span>
          </span>
          <ChevronDownIcon width={16} height={16} className="hide-sm" />
        </button>
      </div>
    </header>
  );
}
