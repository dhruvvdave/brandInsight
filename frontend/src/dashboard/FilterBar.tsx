import {
  CalendarIcon,
  ChevronDownIcon,
  GlobeIcon,
  TagIcon,
  UsersIcon,
} from "../icons";

const FILTERS = [
  { icon: CalendarIcon, label: "Time Range", value: "Last 12 Months" },
  { icon: GlobeIcon, label: "Region", value: "Global" },
  { icon: TagIcon, label: "Category", value: "All Categories" },
  { icon: UsersIcon, label: "Market Segment", value: "All Segments" },
];

export default function FilterBar() {
  return (
    <div className="filter-bar">
      {FILTERS.map(({ icon: Icon, label, value }) => (
        <button className="filter-chip" key={label}>
          <Icon width={18} height={18} />
          <span className="filter-label">{label}</span>
          <span className="filter-value">{value}</span>
          <ChevronDownIcon width={16} height={16} className="filter-caret" />
        </button>
      ))}
    </div>
  );
}
