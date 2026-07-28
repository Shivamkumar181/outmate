import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import TopBar from "@/components/layout/TopBar";
import PipelineView from "@/components/deals/PipelineView";
import ListView from "@/components/deals/ListView";
import ForecastView from "@/components/deals/ForecastView";
import NewDealDialog from "@/components/deals/NewDealDialog";
import SettingsPanel from "@/components/deals/SettingsPanel";
import { dealsApi, stagesApi } from "@/lib/api";

export default function DealsPage() {
  const [deals, setDeals] = useState([]);
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("Pipeline");
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [filters, setFilters] = useState({
    owners: [],
    stages: [],
    sources: [],
  });

  const activeStages = useMemo(
    () =>
      stages.filter((s) => s.active).sort((a, b) => a.position - b.position),
    [stages],
  );

  const load = async () => {
    setLoading(true);
    try {
      const [d, s] = await Promise.all([dealsApi.list(), stagesApi.list()]);
      console.log("[DealsPage] Deals loaded:", d);
      console.log("[DealsPage] Stages loaded:", s);
      console.log("[DealsPage] Deals count:", d?.length || 0);
      setDeals(d || []);
      setStages(s || []);
    } catch (e) {
      console.error("[DealsPage] Error loading:", e);
      toast.error("Could not load pipeline");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const { owners = [], stages: stageF = [], sources = [] } = filters;
    return deals.filter((d) => {
      if (owners.length && !owners.includes(d.owner)) return false;
      if (stageF.length && !stageF.includes(d.stage)) return false;
      if (sources.length && !sources.includes(d.source)) return false;
      if (!q) return true;
      return [
        d.title,
        d.company,
        d.contact,
        d.owner,
        d.quick_note,
        d.signal,
        d.next_step,
      ]
        .filter(Boolean)
        .some((s) => String(s).toLowerCase().includes(q));
    });
  }, [deals, search, filters]);

  const handleUpdate = async (id, patch) => {
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)));
    try {
      const updated = await dealsApi.update(id, patch);
      setDeals((prev) => prev.map((d) => (d.id === id ? updated : d)));
    } catch (e) {
      toast.error("Update failed");
      load();
    }
  };

  const handleDelete = async (id) => {
    setDeals((prev) => prev.filter((d) => d.id !== id));
    try {
      await dealsApi.remove(id);
      toast.success("Deal deleted");
    } catch (e) {
      toast.error("Delete failed");
      load();
    }
  };

  const handleCreate = async (payload) => {
    try {
      const created = await dealsApi.create(payload);
      setDeals((prev) => [...prev, created]);
      toast.success(`Created "${created.title}"`);
      setDialogOpen(false);
    } catch (e) {
      toast.error("Could not create deal");
    }
  };

  const handleReorder = async (items) => {
    setDeals((prev) => {
      const map = new Map(prev.map((d) => [d.id, d]));
      for (const it of items) {
        const cur = map.get(it.id);
        if (cur)
          map.set(it.id, { ...cur, stage: it.stage, position: it.position });
      }
      return Array.from(map.values());
    });
    try {
      await dealsApi.reorder(items);
    } catch (e) {
      toast.error("Reorder failed");
      load();
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0" data-testid="deals-page">
      <TopBar
        view={view}
        setView={setView}
        onNewDeal={() => setDialogOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        search={search}
        setSearch={setSearch}
        filters={filters}
        setFilters={setFilters}
        stages={activeStages}
      />

      {view === "Pipeline" && (
        <PipelineView
          deals={filtered}
          stages={activeStages}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          onReorder={handleReorder}
          onStagesChanged={load}
        />
      )}
      {view === "List" && (
        <ListView
          deals={filtered}
          stages={activeStages}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
      {view === "Forecast" && (
        <ForecastView deals={filtered} stages={activeStages} />
      )}

      <NewDealDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreate={handleCreate}
        stages={activeStages}
      />
      <SettingsPanel
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        stages={stages}
        onStagesChanged={load}
      />
      {loading && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 text-xs text-zinc-500">
          loading pipeline…
        </div>
      )}
    </div>
  );
}
