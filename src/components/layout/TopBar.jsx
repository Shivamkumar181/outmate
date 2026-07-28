import {
  Search,
  Bell,
  ChevronDown,
  Plus,
  Wallet,
  Settings2,
  Minimize2,
  Maximize2,
  Check,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { OWNERS, STAGE_COLORS } from "@/lib/constants";
import { useSettings } from "@/context/SettingsContext";

export default function TopBar({
  view,
  setView,
  onNewDeal,
  onOpenSettings,
  search,
  setSearch,
  filters,
  setFilters,
  stages,
}) {
  const { settings, updateSettings } = useSettings();
  const cardSize = settings.default_card_size || "expanded";

  const toggleFilter = (key, value) => {
    setFilters((prev) => {
      const list = prev[key] || [];
      const has = list.includes(value);
      return {
        ...prev,
        [key]: has ? list.filter((x) => x !== value) : [...list, value],
      };
    });
  };
  const clearFilter = (key) => setFilters((prev) => ({ ...prev, [key]: [] }));

  const activeFilterCount = Object.values(filters || {}).reduce(
    (sum, arr) => sum + (arr?.length || 0),
    0,
  );
  const clearAll = () => setFilters({ owners: [], stages: [], sources: [] });

  return (
    <div className="sticky top-0 z-30 bg-[#09090b]/95 backdrop-blur border-b border-zinc-900">
      {/* Row 1 */}
      <div className="h-14 flex items-center gap-4 px-6">
        <h1 className="font-display text-[22px] font-semibold tracking-tight">
          Deals
        </h1>

        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              data-testid="deals-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search deals"
              className="w-full h-9 pl-9 pr-3 bg-zinc-950 border border-zinc-800 rounded-md text-[13px] placeholder:text-zinc-600 focus:outline-none focus:border-zinc-700 focus:ring-2 focus:ring-violet-500/20"
            />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3">
          {view === "Pipeline" && (
            <button
              data-testid="board-size-toggle"
              onClick={() =>
                updateSettings({
                  default_card_size:
                    cardSize === "short" ? "expanded" : "short",
                })
              }
              title={
                cardSize === "short" ? "Expand all cards" : "Compact all cards"
              }
              className="h-9 px-2.5 flex items-center gap-1.5 rounded-md bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-[12px] text-zinc-300"
            >
              {cardSize === "short" ? (
                <Maximize2 className="w-3.5 h-3.5" />
              ) : (
                <Minimize2 className="w-3.5 h-3.5" />
              )}
              {cardSize === "short" ? "Expanded" : "Short"}
            </button>
          )}

          <div className="flex items-center gap-1 p-0.5 bg-zinc-950 border border-zinc-800 rounded-md">
            {["Pipeline", "List", "Forecast"].map((v) => (
              <button
                key={v}
                data-testid={`view-toggle-${v.toLowerCase()}`}
                onClick={() => setView(v)}
                className={[
                  "text-[12px] font-medium px-2.5 h-7 rounded transition-colors",
                  view === v
                    ? "bg-zinc-800 text-zinc-100"
                    : "text-zinc-400 hover:text-zinc-100",
                ].join(" ")}
              >
                {v}
              </button>
            ))}
          </div>

          <Button
            data-testid="new-deal-button"
            onClick={onNewDeal}
            className="h-9 bg-violet-600 hover:bg-violet-500 text-white text-[12px] font-medium rounded-md gap-1.5"
          >
            <Plus className="w-4 h-4" strokeWidth={2.25} />
            New Deal
          </Button>

          <button
            data-testid="open-settings-button"
            onClick={onOpenSettings}
            className="w-9 h-9 rounded-md bg-zinc-950 border border-zinc-800 hover:border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors"
            title="Deals settings"
          >
            <Settings2 className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3 pl-3 border-l border-zinc-900">
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
              <Wallet className="w-3.5 h-3.5 text-emerald-400" />
              <span>0 credits</span>
            </div>
            <button
              className="w-8 h-8 rounded-md hover:bg-zinc-900 flex items-center justify-center text-zinc-400 relative"
              data-testid="notifications-btn"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rose-400" />
            </button>
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-rose-500 to-fuchsia-500 flex items-center justify-center text-[11px] font-semibold text-white">
              R
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 - filters */}
      <div className="h-11 flex items-center gap-1.5 px-6 overflow-x-auto om-scroll border-t border-zinc-900/70">
        {/* Owner */}
        <FilterDropdown
          testid="filter-owner"
          label="Owner"
          active={filters.owners?.length || 0}
          onClear={() => clearFilter("owners")}
        >
          {OWNERS.map((o) => (
            <DropdownMenuCheckboxItem
              key={o.name}
              checked={filters.owners?.includes(o.name)}
              onCheckedChange={() => toggleFilter("owners", o.name)}
              className="text-[12px]"
              data-testid={`filter-owner-option-${o.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {o.name}
            </DropdownMenuCheckboxItem>
          ))}
        </FilterDropdown>

        {/* Stage */}
        <FilterDropdown
          testid="filter-stage"
          label="Stage"
          active={filters.stages?.length || 0}
          onClear={() => clearFilter("stages")}
        >
          {stages.map((s) => (
            <DropdownMenuCheckboxItem
              key={s.id}
              checked={filters.stages?.includes(s.name)}
              onCheckedChange={() => toggleFilter("stages", s.name)}
              className="text-[12px] gap-2"
              data-testid={`filter-stage-option-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${STAGE_COLORS[s.color]?.dot || "bg-zinc-500"}`}
              />
              {s.name}
            </DropdownMenuCheckboxItem>
          ))}
        </FilterDropdown>

        {/* Source */}
        <FilterDropdown
          testid="filter-source"
          label="Source"
          active={filters.sources?.length || 0}
          onClear={() => clearFilter("sources")}
        >
          {[
            "Cold Email",
            "LinkedIn",
            "Website Visitor",
            "Outbound",
            "Referral",
          ].map((s) => (
            <DropdownMenuCheckboxItem
              key={s}
              checked={filters.sources?.includes(s)}
              onCheckedChange={() => toggleFilter("sources", s)}
              className="text-[12px]"
              data-testid={`filter-source-option-${s.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {s}
            </DropdownMenuCheckboxItem>
          ))}
        </FilterDropdown>

        {/* Placeholder filters */}
        {[
          "Intent",
          "Industry",
          "Company Size",
          "Revenue",
          "Tech Stack",
          "Buying Signals",
          "Last Activity",
          "Meeting",
          "Next Action",
          "Tags",
        ].map((label) => (
          <button
            key={label}
            data-testid={`filter-${label.toLowerCase().replace(/\s+/g, "-")}`}
            className="shrink-0 h-7 px-2.5 rounded-md bg-zinc-950 border border-zinc-800 text-[11.5px] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 transition-colors flex items-center gap-1.5 opacity-70"
            title="Coming soon"
          >
            <span>{label}</span>
            <ChevronDown className="w-3 h-3 text-zinc-500" />
          </button>
        ))}

        {activeFilterCount > 0 && (
          <button
            data-testid="filter-clear-all"
            onClick={clearAll}
            className="ml-2 shrink-0 h-7 px-2 rounded-md text-[11.5px] text-zinc-400 hover:text-rose-300 flex items-center gap-1"
          >
            <X className="w-3 h-3" /> Clear ({activeFilterCount})
          </button>
        )}
      </div>
    </div>
  );
}

function FilterDropdown({ testid, label, active, onClear, children }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          data-testid={testid}
          className={[
            "shrink-0 h-7 px-2.5 rounded-md border text-[11.5px] flex items-center gap-1.5 transition-colors",
            active
              ? "bg-violet-950/40 border-violet-800/60 text-violet-200"
              : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-zinc-100",
          ].join(" ")}
        >
          <span>{label}</span>
          {active > 0 && (
            <span className="inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-violet-500/20 text-violet-200 text-[9.5px] font-semibold tabular-nums">
              {active}
            </span>
          )}
          <ChevronDown className="w-3 h-3 text-zinc-500" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="bg-zinc-950 border border-zinc-800 text-zinc-200 min-w-48"
      >
        <div className="flex items-center justify-between px-2 py-1.5">
          <DropdownMenuLabel className="text-zinc-500 text-[10px] tracking-wider p-0">
            {label.toUpperCase()}
          </DropdownMenuLabel>
          {active > 0 && (
            <button
              onClick={onClear}
              className="text-[10.5px] text-zinc-500 hover:text-rose-300"
              data-testid={`${testid}-clear`}
            >
              clear
            </button>
          )}
        </div>
        <DropdownMenuSeparator className="bg-zinc-800" />
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
