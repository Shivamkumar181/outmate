import { useMemo } from "react";
import {
  STAGE_COLORS,
  formatMoney,
  isInForecastWindow,
  WINDOW_LABELS,
  ageDays,
} from "@/lib/constants";
import { useSettings } from "@/context/SettingsContext";
import {
  TrendingUp,
  LayoutList,
  Timer,
  CalendarClock,
  Wallet,
} from "lucide-react";

export default function ForecastView({ deals, stages }) {
  const { settings } = useSettings();
  const metrics = settings.forecast_metrics || {};
  const windowKey = settings.forecast_window || "quarter";

  const openDeals = useMemo(
    () => deals.filter((d) => !isTerminalStage(d.stage, stages)),
    [deals, stages],
  );
  const closedDeals = useMemo(
    () => deals.filter((d) => isTerminalStage(d.stage, stages)),
    [deals, stages],
  );

  const totalValue = useMemo(
    () => openDeals.reduce((s, d) => s + (Number(d.value) || 0), 0),
    [openDeals],
  );
  const expectedValue = useMemo(
    () =>
      openDeals
        .filter((d) => isInForecastWindow(d.expected_close, windowKey))
        .reduce((s, d) => s + (Number(d.value) || 0), 0),
    [openDeals, windowKey],
  );
  const avgAge = useMemo(() => {
    if (openDeals.length === 0) return 0;
    const sum = openDeals.reduce((s, d) => s + ageDays(d.created_at), 0);
    return Math.round(sum / openDeals.length);
  }, [openDeals]);
  const avgCycle = useMemo(() => {
    if (closedDeals.length === 0) return 0;
    const sum = closedDeals.reduce((s, d) => s + ageDays(d.created_at), 0);
    return Math.round(sum / closedDeals.length);
  }, [closedDeals]);

  const byStage = useMemo(() => {
    const stagesActive = stages.filter((s) => s.active);
    const grand = stagesActive.reduce((s, st) => {
      const value = deals
        .filter((d) => d.stage === st.name)
        .reduce((sum, d) => sum + (Number(d.value) || 0), 0);
      return s + value;
    }, 0);
    return stagesActive.map((st) => {
      const dealsInStage = deals.filter((d) => d.stage === st.name);
      const value = dealsInStage.reduce(
        (sum, d) => sum + (Number(d.value) || 0),
        0,
      );
      const pct = grand > 0 ? (value / grand) * 100 : 0;
      return { stage: st, value, count: dealsInStage.length, pct };
    });
  }, [deals, stages]);

  return (
    <div
      className="flex-1 overflow-y-auto om-scroll"
      data-testid="forecast-view"
    >
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <header className="flex items-baseline justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-zinc-100">
              Forecast
            </h2>
            <p className="text-[12px] text-zinc-500 mt-0.5">
              Snapshot of the pipeline — window:{" "}
              <span className="text-zinc-300">{WINDOW_LABELS[windowKey]}</span>
            </p>
          </div>
        </header>

        {/* Metric strip */}
        <section
          className="grid grid-cols-2 md:grid-cols-5 gap-3"
          data-testid="forecast-metrics-strip"
        >
          {metrics.total_value && (
            <MetricCard
              testid="metric-total-value"
              icon={Wallet}
              label="Total pipeline value"
              value={formatMoney(totalValue, settings)}
              hint={`${openDeals.length} open deals`}
              accent="violet"
            />
          )}
          {metrics.deal_count && (
            <MetricCard
              testid="metric-deal-count"
              icon={LayoutList}
              label="Open deals"
              value={openDeals.length.toString()}
              hint={`${closedDeals.length} closed`}
              accent="sky"
            />
          )}
          {metrics.expected_value && (
            <MetricCard
              testid="metric-expected-value"
              icon={CalendarClock}
              label={`Expected ${WINDOW_LABELS[windowKey]}`}
              value={formatMoney(expectedValue, settings)}
              hint="Based on close date"
              accent="emerald"
            />
          )}
          {metrics.avg_age && (
            <MetricCard
              testid="metric-avg-age"
              icon={Timer}
              label="Avg deal age"
              value={`${avgAge}d`}
              hint="open deals"
              accent="amber"
            />
          )}
          <MetricCard
            testid="metric-avg-cycle"
            icon={TrendingUp}
            label="Avg cycle length"
            value={`${avgCycle}d`}
            hint="closed deals"
            accent="rose"
          />
        </section>

        {/* Value by stage */}
        {metrics.value_by_stage && (
          <section
            className="om-card border border-zinc-800/80 rounded-lg p-5"
            data-testid="forecast-value-by-stage"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-sm font-semibold text-zinc-200">
                Value by stage
              </h3>
              <span className="text-[11px] text-zinc-500 tabular-nums">
                Total{" "}
                {formatMoney(
                  byStage.reduce((s, x) => s + x.value, 0),
                  settings,
                )}
              </span>
            </div>

            {/* Stacked bar */}
            <div
              className="w-full h-3 rounded-full bg-zinc-900 overflow-hidden flex"
              data-testid="forecast-stage-bar"
            >
              {byStage.map((b) => (
                <div
                  key={b.stage.id}
                  className={`${STAGE_COLORS[b.stage.color]?.bar || "bg-zinc-600"} h-full transition-all`}
                  style={{ width: `${b.pct}%` }}
                  title={`${b.stage.name}: ${formatMoney(b.value, settings)}`}
                />
              ))}
            </div>

            {/* Table breakdown */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              {byStage.map((b) => (
                <div
                  key={b.stage.id}
                  className="flex items-center gap-3 text-[12px]"
                  data-testid={`forecast-stage-row-${b.stage.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${STAGE_COLORS[b.stage.color]?.dot || "bg-zinc-500"}`}
                  />
                  <span className="flex-1 truncate text-zinc-300">
                    {b.stage.name}
                  </span>
                  <span className="tabular-nums text-zinc-500">{b.count}</span>
                  <span className="tabular-nums text-zinc-100 font-mono-ui w-24 text-right">
                    {formatMoney(b.value, settings)}
                  </span>
                  <span className="w-10 text-right tabular-nums text-zinc-500 font-mono-ui text-[11px]">
                    {b.pct.toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function isTerminalStage(stageName, stages) {
  const s = stages.find((x) => x.name === stageName);
  return !!s?.terminal;
}

function MetricCard({
  icon: Icon,
  label,
  value,
  hint,
  testid,
  accent = "violet",
}) {
  const accentClass = {
    violet: "text-violet-300",
    sky: "text-sky-300",
    emerald: "text-emerald-300",
    amber: "text-amber-300",
    rose: "text-rose-300",
  }[accent];
  return (
    <div
      className="om-card border border-zinc-800/80 rounded-lg p-4"
      data-testid={testid}
    >
      <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] text-zinc-500 font-medium">
        <Icon className={`w-3.5 h-3.5 ${accentClass}`} />
        {label}
      </div>
      <div className="mt-2 font-display text-2xl font-semibold text-zinc-100 tabular-nums">
        {value}
      </div>
      {hint && <div className="mt-1 text-[11px] text-zinc-500">{hint}</div>}
    </div>
  );
}
