import { useMemo, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, Trash2, ArrowUp, ArrowDown, Lock } from "lucide-react";
import { toast } from "sonner";
import { CURRENCIES, STAGE_COLORS, STAGE_COLOR_OPTIONS } from "@/lib/constants";
import { useSettings } from "@/context/SettingsContext";
import { stagesApi } from "@/lib/api";

export default function SettingsPanel({
  open,
  onOpenChange,
  stages,
  onStagesChanged,
}) {
  const { settings, updateSettings } = useSettings();
  const [newStageName, setNewStageName] = useState("");
  const [newStageColor, setNewStageColor] = useState("sky");
  const activeNonTerminal = useMemo(
    () => stages.filter((s) => s.active && !s.terminal),
    [stages],
  );

  const setCardField = (key, value) => {
    updateSettings({ card_fields: { ...settings.card_fields, [key]: value } });
  };
  const setForecastMetric = (key, value) => {
    updateSettings({
      forecast_metrics: { ...settings.forecast_metrics, [key]: value },
    });
  };

  const addStage = async () => {
    const name = newStageName.trim();
    if (!name) return;
    try {
      await stagesApi.create({ name, color: newStageColor });
      toast.success(`Stage "${name}" added`);
      setNewStageName("");
      onStagesChanged();
    } catch (e) {
      toast.error("Could not add stage");
    }
  };

  const removeStage = async (stage) => {
    if (stage.terminal) return;
    const fallback =
      activeNonTerminal.find((s) => s.id !== stage.id)?.name || "Qualified";
    try {
      await stagesApi.remove(stage.id, fallback);
      toast.success(`Stage removed — deals moved to ${fallback}`);
      onStagesChanged();
    } catch (e) {
      toast.error("Could not remove stage");
    }
  };

  const moveStage = async (idx, dir) => {
    const sorted = [...stages].sort((a, b) => a.position - b.position);
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= sorted.length) return;
    [sorted[idx], sorted[swapIdx]] = [sorted[swapIdx], sorted[idx]];
    try {
      await stagesApi.reorder(sorted.map((s) => s.id));
      onStagesChanged();
    } catch (e) {
      toast.error("Could not reorder");
    }
  };

  const renameStage = async (stage, name) => {
    const trimmed = name.trim();
    if (!trimmed || trimmed === stage.name) return;
    try {
      await stagesApi.update(stage.id, { name: trimmed });
      onStagesChanged();
    } catch (e) {
      toast.error("Could not rename stage");
    }
  };

  const changeColor = async (stage, color) => {
    try {
      await stagesApi.update(stage.id, { color });
      onStagesChanged();
    } catch (e) {
      toast.error("Could not update color");
    }
  };

  const sortedStages = [...stages].sort((a, b) => a.position - b.position);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[440px] sm:max-w-md bg-zinc-950 border-l border-zinc-800 text-zinc-100 p-0 overflow-y-auto om-scroll"
        data-testid="settings-panel"
      >
        <SheetHeader className="px-6 pt-6 pb-3">
          <SheetTitle className="font-display">Deals settings</SheetTitle>
          <SheetDescription className="text-zinc-500 text-[12.5px]">
            Configure display units, card fields, stages, and forecast metrics.
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="display" className="w-full">
          <TabsList className="mx-6 mb-2 bg-zinc-900 border border-zinc-800 h-9">
            <TabsTrigger
              value="display"
              data-testid="settings-tab-display"
              className="text-[12px] data-[state=active]:bg-zinc-800"
            >
              Display
            </TabsTrigger>
            <TabsTrigger
              value="stages"
              data-testid="settings-tab-stages"
              className="text-[12px] data-[state=active]:bg-zinc-800"
            >
              Stages
            </TabsTrigger>
            <TabsTrigger
              value="forecast"
              data-testid="settings-tab-forecast"
              className="text-[12px] data-[state=active]:bg-zinc-800"
            >
              Forecast
            </TabsTrigger>
          </TabsList>

          {/* Display tab */}
          <TabsContent
            value="display"
            className="px-6 pb-8 space-y-6"
            data-testid="settings-content-display"
          >
            <Section title="Currency">
              <Field label="Main currency">
                <Select
                  value={settings.currency}
                  onValueChange={(v) => updateSettings({ currency: v })}
                >
                  <SelectTrigger
                    data-testid="settings-currency"
                    className="bg-zinc-900 border-zinc-800"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                    {Object.entries(CURRENCIES).map(([code, c]) => (
                      <SelectItem key={code} value={code}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Display format">
                <Select
                  value={settings.currency_format}
                  onValueChange={(v) => updateSettings({ currency_format: v })}
                >
                  <SelectTrigger
                    data-testid="settings-currency-format"
                    className="bg-zinc-900 border-zinc-800"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                    <SelectItem value="compact">Compact ($5.6k)</SelectItem>
                    <SelectItem value="full">Full ($5,600)</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </Section>

            <Section title="Dates">
              <Field label="Date format">
                <Select
                  value={settings.date_format}
                  onValueChange={(v) => updateSettings({ date_format: v })}
                >
                  <SelectTrigger
                    data-testid="settings-date-format"
                    className="bg-zinc-900 border-zinc-800"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                    <SelectItem value="MDY">MMM DD, YYYY (US)</SelectItem>
                    <SelectItem value="DMY">DD MMM YYYY (Intl)</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Style">
                <Select
                  value={settings.date_style}
                  onValueChange={(v) => updateSettings({ date_style: v })}
                >
                  <SelectTrigger
                    data-testid="settings-date-style"
                    className="bg-zinc-900 border-zinc-800"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                    <SelectItem value="relative">Relative (3d ago)</SelectItem>
                    <SelectItem value="absolute">
                      Absolute (Jul 25, 2026)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </Section>

            <Section title="Card fields">
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {Object.entries(settings.card_fields || {})
                  .filter(([key]) => key in CARD_FIELD_LABELS)
                  .map(([key, val]) => (
                    <ToggleRow
                      key={key}
                      testid={`settings-card-${key}`}
                      label={CARD_FIELD_LABELS[key]}
                      checked={val}
                      onChange={(v) => setCardField(key, v)}
                    />
                  ))}
              </div>
            </Section>

            <Section title="Signal / Notes row">
              <Field label="Row label">
                <Select
                  value={settings.notes_label}
                  onValueChange={(v) => updateSettings({ notes_label: v })}
                >
                  <SelectTrigger
                    data-testid="settings-notes-label"
                    className="bg-zinc-900 border-zinc-800"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                    <SelectItem value="Notes">Notes</SelectItem>
                    <SelectItem value="Update">Update</SelectItem>
                    <SelectItem value="Notification">Notification</SelectItem>
                    <SelectItem value="Signal">Signal</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Display style">
                <Select
                  value={settings.signal_display}
                  onValueChange={(v) => updateSettings({ signal_display: v })}
                >
                  <SelectTrigger
                    data-testid="settings-signal-display"
                    className="bg-zinc-900 border-zinc-800"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                    <SelectItem value="text_only">Text only</SelectItem>
                    <SelectItem value="text_label">Text + label</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </Section>

            <Section title="Default card size">
              <Field label="Show cards as">
                <Select
                  value={settings.default_card_size}
                  onValueChange={(v) =>
                    updateSettings({ default_card_size: v })
                  }
                >
                  <SelectTrigger
                    data-testid="settings-default-card-size"
                    className="bg-zinc-900 border-zinc-800"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                    <SelectItem value="expanded">
                      Expanded (full detail)
                    </SelectItem>
                    <SelectItem value="short">Short (compact)</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </Section>
          </TabsContent>

          {/* Stages tab */}
          <TabsContent
            value="stages"
            className="px-6 pb-8 space-y-5"
            data-testid="settings-content-stages"
          >
            <div className="text-[12px] text-zinc-500 leading-relaxed">
              Manage the stages that appear on your pipeline. Closed Won /
              Closed Lost are terminal and cannot be removed. Recommended: keep
              6–7 active stages.
            </div>

            <div className="space-y-1.5" data-testid="stages-list">
              {sortedStages.map((s, idx) => (
                <div
                  key={s.id}
                  className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/40 px-2.5 py-1.5"
                  data-testid={`stage-item-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        className={`w-4 h-4 rounded-full ${STAGE_COLORS[s.color]?.bar || "bg-zinc-600"} ring-2 ring-zinc-950`}
                        title="Change color"
                        data-testid={`stage-color-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
                      />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-zinc-950 border border-zinc-800 grid grid-cols-6 p-2 gap-1">
                      {STAGE_COLOR_OPTIONS.map((c) => (
                        <button
                          key={c}
                          onClick={() => changeColor(s, c)}
                          className={`w-5 h-5 rounded-full ${STAGE_COLORS[c].bar} hover:ring-2 ring-white/40`}
                          title={c}
                        />
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <input
                    defaultValue={s.name}
                    onBlur={(e) => renameStage(s, e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && e.currentTarget.blur()
                    }
                    className="flex-1 bg-transparent text-[13px] text-zinc-100 outline-none focus:bg-zinc-900 rounded px-1 py-0.5"
                    data-testid={`stage-name-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
                    disabled={s.terminal}
                  />

                  {s.terminal ? (
                    <span className="inline-flex items-center gap-1 text-[10px] text-zinc-500 mr-1">
                      <Lock className="w-3 h-3" /> terminal
                    </span>
                  ) : (
                    <>
                      <button
                        onClick={() => moveStage(idx, -1)}
                        className="w-6 h-6 rounded hover:bg-zinc-800 text-zinc-500 flex items-center justify-center"
                        title="Move up"
                        data-testid={`stage-up-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => moveStage(idx, 1)}
                        className="w-6 h-6 rounded hover:bg-zinc-800 text-zinc-500 flex items-center justify-center"
                        title="Move down"
                        data-testid={`stage-down-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => removeStage(s)}
                        className="w-6 h-6 rounded hover:bg-rose-950/40 text-zinc-500 hover:text-rose-300 flex items-center justify-center"
                        title="Remove"
                        data-testid={`stage-remove-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-zinc-900 space-y-2">
              <Label className="text-[11px] uppercase tracking-wider text-zinc-500">
                Add new stage
              </Label>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      className={`w-8 h-8 rounded-md border border-zinc-800 flex items-center justify-center`}
                      title="Pick color"
                      data-testid="new-stage-color"
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full ${STAGE_COLORS[newStageColor].bar}`}
                      />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-zinc-950 border border-zinc-800 grid grid-cols-6 p-2 gap-1">
                    {STAGE_COLOR_OPTIONS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setNewStageColor(c)}
                        className={`w-5 h-5 rounded-full ${STAGE_COLORS[c].bar} hover:ring-2 ring-white/40`}
                        title={c}
                      />
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <Input
                  value={newStageName}
                  onChange={(e) => setNewStageName(e.target.value)}
                  placeholder="Stage name (e.g. Discovery)"
                  data-testid="new-stage-name"
                  className="bg-zinc-900 border-zinc-800 h-8"
                  onKeyDown={(e) => e.key === "Enter" && addStage()}
                />
                <Button
                  onClick={addStage}
                  disabled={!newStageName.trim()}
                  data-testid="new-stage-submit"
                  className="h-8 bg-violet-600 hover:bg-violet-500 text-white text-[12px] gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Forecast tab */}
          <TabsContent
            value="forecast"
            className="px-6 pb-8 space-y-6"
            data-testid="settings-content-forecast"
          >
            <Section title="Default window">
              <Field label="Time window">
                <Select
                  value={settings.forecast_window}
                  onValueChange={(v) => updateSettings({ forecast_window: v })}
                >
                  <SelectTrigger
                    data-testid="settings-forecast-window"
                    className="bg-zinc-900 border-zinc-800"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                    <SelectItem value="month">This month</SelectItem>
                    <SelectItem value="quarter">This quarter</SelectItem>
                    <SelectItem value="last_90">Last / next 90 days</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </Section>

            <Section title="Metrics shown">
              <div className="space-y-2">
                {Object.entries(settings.forecast_metrics || {}).map(
                  ([key, val]) => (
                    <ToggleRow
                      key={key}
                      testid={`settings-forecast-${key}`}
                      label={FORECAST_METRIC_LABELS[key] || key}
                      checked={val}
                      onChange={(v) => setForecastMetric(key, v)}
                    />
                  ),
                )}
              </div>
            </Section>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}

const CARD_FIELD_LABELS = {
  company: "Company",
  contact: "Contact",
  owner: "Owner",
  source: "Source",
  signal: "Notes / Signal row",
  dates: "Created / Updated",
  emails: "Email count",
  tasks: "Task count",
  age: "Age",
};

const FORECAST_METRIC_LABELS = {
  total_value: "Total pipeline value",
  deal_count: "Number of deals",
  value_by_stage: "Value by stage",
  expected_value: "Expected value in window",
  avg_age: "Average deal age",
};

function Section({ title, children }) {
  return (
    <div className="space-y-3">
      <div className="text-[10.5px] uppercase tracking-[0.14em] font-medium text-zinc-500">
        {title}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[12px] text-zinc-400">{label}</Label>
      {children}
    </div>
  );
}

function ToggleRow({ label, checked, onChange, testid }) {
  return (
    <div className="flex items-center justify-between py-1">
      <Label className="text-[12.5px] text-zinc-200">{label}</Label>
      <Switch
        checked={!!checked}
        onCheckedChange={onChange}
        data-testid={testid}
      />
    </div>
  );
}
