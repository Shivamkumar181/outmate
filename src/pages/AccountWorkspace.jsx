import { useEffect, useState, useMemo } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowLeft,
  ExternalLink,
  Globe,
  Linkedin,
  Building2,
  MapPin,
  Users,
  Calendar,
  ChevronDown,
  Sparkles,
  Rocket,
  ListChecks,
  UserCircle2,
  ArrowUpRight,
  Bookmark,
  Save,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { dealsApi, stagesApi } from "@/lib/api";
import { useSettings } from "@/context/SettingsContext";
import {
  AVATAR_COLORS,
  STAGE_COLORS,
  OWNERS,
  PRIORITY_OPTIONS,
  PRIORITY_STYLES,
  formatFullMoney,
  formatDate,
  ageDays,
} from "@/lib/constants";
import InlineEdit from "@/components/deals/InlineEdit";

export default function AccountWorkspace() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { settings } = useSettings();
  const [deal, setDeal] = useState(null);
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    Promise.all([dealsApi.get(id), stagesApi.list()])
      .then(([d, s]) => {
        if (!alive) return;
        setDeal(d);
        setStages(s);
      })
      .catch(() => toast.error("Could not load account"))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [id]);

  const patch = async (updates) => {
    setDeal((d) => ({ ...d, ...updates }));
    try {
      const updated = await dealsApi.update(id, updates);
      setDeal(updated);
    } catch {
      toast.error("Update failed");
    }
  };

  const derived = useMemo(() => {
    if (!deal) return null;
    const days = ageDays(deal.created_at);
    const currentStage = stages.find((s) => s.name === deal.stage);
    const stageIdx = stages.findIndex((s) => s.name === deal.stage);
    const totalNonTerminal = stages.filter((s) => !s.terminal).length;
    const probability = currentStage?.terminal
      ? deal.stage === "Closed Won"
        ? 100
        : 0
      : Math.min(
          95,
          Math.round(((stageIdx + 1) / Math.max(1, totalNonTerminal)) * 80),
        );
    // health: young + engaged = healthy; old + low email = at risk
    let health = "Healthy";
    if (days > 30 && deal.email_count < 3) health = "At risk";
    else if (days > 14 && !currentStage?.terminal) health = "Moderate";
    // buying score: proxy from email + task engagement + probability
    const buying = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          deal.email_count * 4 + deal.task_count * 3 + probability * 0.4,
        ),
      ),
    );
    // relationship score
    const relationship = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          30 +
            deal.email_count * 3 +
            deal.task_count * 2 +
            (currentStage?.terminal ? 20 : 0),
        ),
      ),
    );
    return { days, probability, health, buying, relationship, currentStage };
  }, [deal, stages]);

  if (loading || !deal) {
    return (
      <div className="flex-1 flex items-center justify-center text-zinc-500 text-sm">
        Loading account…
      </div>
    );
  }

  const initial = (deal.title || "?").charAt(0).toUpperCase();
  const avatarClass = AVATAR_COLORS[deal.owner_color] || AVATAR_COLORS.teal;

  return (
    <div
      className="flex-1 flex flex-col min-w-0 min-h-screen bg-[#09090b]"
      data-testid="account-workspace"
    >
      {/* Header bar */}
      <div className="sticky top-0 z-30 bg-[#09090b]/95 backdrop-blur border-b border-zinc-900">
        <div className="px-6 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="text-[12px] text-zinc-500 hover:text-zinc-200 flex items-center gap-1"
            data-testid="account-back"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <Link to="/deals" className="hover:text-violet-300">
              Companies
            </Link>
            <span className="text-zinc-700">/</span>
            <span className="text-zinc-300">{deal.title}</span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="outline"
              className="h-8 border-zinc-800 bg-zinc-950 text-zinc-300 text-[12px] gap-1.5"
              data-testid="account-add-to-list"
            >
              <Bookmark className="w-3.5 h-3.5" /> Add to list
            </Button>
            <Button
              className="h-8 bg-amber-400 hover:bg-amber-300 text-amber-950 text-[12px] font-medium gap-1.5"
              data-testid="account-save-company"
            >
              <Save className="w-3.5 h-3.5" /> Save company
            </Button>
          </div>
        </div>
        {/* Identity row */}
        <div className="px-6 pb-5 flex items-start gap-4">
          <div
            className={`w-14 h-14 rounded-md ${avatarClass} flex items-center justify-center text-2xl font-semibold shrink-0`}
            data-testid="account-avatar"
          >
            {initial}
          </div>
          <div className="flex-1 min-w-0">
            <h1
              className="font-display text-2xl font-semibold tracking-tight text-zinc-100"
              data-testid="account-title"
            >
              {deal.title}
            </h1>
            <div className="mt-1 text-[13px] text-zinc-500 flex items-center gap-3 flex-wrap">
              {deal.industry && (
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {deal.industry}
                </span>
              )}
              {deal.headquarters && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {deal.headquarters}
                </span>
              )}
              {deal.employees > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {deal.employees.toLocaleString()} employees
                </span>
              )}
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[10.5px] uppercase tracking-[0.14em] text-zinc-500 font-medium">
              Owner · Stage
            </div>
            <div className="mt-1 text-[13px] text-zinc-200 flex items-center gap-2 justify-end">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`w-4 h-4 rounded ${AVATAR_COLORS[deal.owner_color] || AVATAR_COLORS.teal} text-[9px] font-semibold flex items-center justify-center`}
                >
                  {deal.owner_initials || (deal.owner || "?").charAt(0)}
                </span>
                {deal.owner || "Unassigned"}
              </span>
              <span className="text-zinc-700">·</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-100">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${STAGE_COLORS[derived.currentStage?.color]?.dot || "bg-zinc-500"}`}
                />
                {deal.stage}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 flex gap-6 px-6 py-6 max-w-[1600px] w-full mx-auto">
        {/* Left profile column */}
        <aside
          className="w-[280px] shrink-0 space-y-6"
          data-testid="account-left-profile"
        >
          <ProfilePanel deal={deal} onPatch={patch} />
          <QuickLinks deal={deal} />
        </aside>

        {/* Center */}
        <div className="flex-1 min-w-0" data-testid="account-center">
          <Tabs defaultValue="overview">
            <TabsList className="bg-transparent border-b border-zinc-900 rounded-none px-0 h-auto pb-0 gap-4">
              {[
                "overview",
                "signals",
                "people",
                "timeline",
                "notes",
                "files",
              ].map((t) => (
                <TabsTrigger
                  key={t}
                  value={t}
                  className="capitalize text-[13px] px-0 h-9 rounded-none border-b-2 border-transparent data-[state=active]:border-violet-500 data-[state=active]:bg-transparent data-[state=active]:text-zinc-100 text-zinc-500"
                  data-testid={`account-tab-${t}`}
                >
                  {t}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent
              value="overview"
              className="pt-6 space-y-6"
              data-testid="account-overview"
            >
              <AccountDetails
                deal={deal}
                derived={derived}
                stages={stages}
                onPatch={patch}
                settings={settings}
              />
              <AboutBlock deal={deal} />
              <SnapshotBlock deal={deal} derived={derived} />
              <TechStack deal={deal} onPatch={patch} />
              <BuyingCommittee deal={deal} />
              <RecentActivity deal={deal} />
            </TabsContent>

            {["signals", "people", "timeline", "notes", "files"].map((t) => (
              <TabsContent key={t} value={t} className="pt-10">
                <div className="text-center max-w-md mx-auto py-16">
                  <div className="w-12 h-12 mx-auto rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
                    <Sparkles className="w-5 h-5 text-violet-400" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-zinc-100 capitalize">
                    {t} — coming soon
                  </h3>
                  <p className="mt-2 text-[13px] text-zinc-500">
                    The {t} experience will land in a subsequent release. For
                    now, use the Overview tab to see the full account context.
                  </p>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Right sidebar */}
        <aside
          className="w-[260px] shrink-0 space-y-5"
          data-testid="account-right-actions"
        >
          <QuickActions deal={deal} stages={stages} onPatch={patch} />
          <HealthCard derived={derived} deal={deal} />
        </aside>
      </div>
    </div>
  );
}

function ProfilePanel({ deal, onPatch }) {
  const rows = [
    {
      label: "Industry",
      node: (
        <InlineEdit
          value={deal.industry}
          onSave={(v) => onPatch({ industry: v })}
          className="text-zinc-200"
          placeholder="—"
        />
      ),
    },
    {
      label: "Headquarters",
      node: (
        <InlineEdit
          value={deal.headquarters}
          onSave={(v) => onPatch({ headquarters: v })}
          className="text-zinc-200"
          placeholder="—"
        />
      ),
    },
    {
      label: "Employees",
      node: (
        <InlineEdit
          value={deal.employees}
          onSave={(v) => onPatch({ employees: Math.round(v) })}
          numeric
          formatDisplay={(v) => Number(v || 0).toLocaleString()}
          className="text-zinc-200"
          placeholder="—"
        />
      ),
    },
    {
      label: "Revenue /\nFunding",
      node: (
        <InlineEdit
          value={`${deal.revenue || ""} ${deal.funding ? "· " + deal.funding : ""}`.trim()}
          onSave={(v) => onPatch({ revenue: v })}
          className="text-zinc-200"
          placeholder="—"
        />
      ),
    },
    {
      label: "Website",
      node: deal.website ? (
        <a
          href={`https://${deal.website}`}
          target="_blank"
          rel="noreferrer"
          className="text-violet-300 hover:underline"
        >
          {deal.website}
        </a>
      ) : (
        <InlineEdit
          value=""
          onSave={(v) => onPatch({ website: v })}
          className="text-zinc-200"
          placeholder="—"
        />
      ),
    },
    {
      label: "LinkedIn",
      node: deal.linkedin ? (
        <a
          href={`https://linkedin.com/company/${deal.linkedin}`}
          target="_blank"
          rel="noreferrer"
          className="text-violet-300 hover:underline"
        >
          Company page
        </a>
      ) : (
        "—"
      ),
    },
    {
      label: "Founded",
      node: (
        <InlineEdit
          value={deal.founded}
          onSave={(v) => onPatch({ founded: Math.round(v) })}
          numeric
          formatDisplay={(v) => String(Math.round(Number(v) || 0))}
          className="text-zinc-200"
          placeholder="—"
        />
      ),
    },
    {
      label: "Primary Domain",
      node: <span className="text-zinc-200">{deal.website || "—"}</span>,
    },
  ];
  return (
    <div
      className="om-card border border-zinc-800 rounded-lg p-4"
      data-testid="profile-panel"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[10.5px] uppercase tracking-[0.14em] text-zinc-500 font-medium">
          Company
        </h3>
      </div>
      <p className="text-[12.5px] text-zinc-400 leading-relaxed mb-4">
        {deal.description ||
          `${deal.title} — no description yet. Click any row below to add details.`}
      </p>
      <div className="space-y-2.5">
        {rows.map((r) => (
          <div
            key={r.label}
            className="grid grid-cols-[110px_1fr] gap-2 text-[12px]"
          >
            <div className="text-zinc-500 whitespace-pre-line">{r.label}</div>
            <div className="text-right truncate">{r.node}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickLinks({ deal }) {
  const links = [
    {
      label: "WE",
      href: deal.website ? `https://${deal.website}` : null,
      title: "Website",
    },
    {
      label: "LI",
      href: deal.linkedin
        ? `https://linkedin.com/company/${deal.linkedin}`
        : null,
      title: "LinkedIn",
    },
    { label: "CR", href: null, title: "Crunchbase" },
    { label: "GI", href: null, title: "GitHub" },
    { label: "DO", href: null, title: "Domain tools" },
    { label: "PR", href: null, title: "Press / news" },
    { label: "CA", href: null, title: "Calendly" },
  ];
  return (
    <div className="om-card border border-zinc-800 rounded-lg p-4">
      <h3 className="text-[10.5px] uppercase tracking-[0.14em] text-zinc-500 font-medium mb-3">
        Quick links
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {links.map((l) => {
          const cls =
            "w-8 h-8 rounded-md flex items-center justify-center text-[10.5px] font-semibold ring-1 ring-inset";
          if (l.href) {
            return (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={`${cls} bg-violet-950/40 text-violet-300 ring-violet-900 hover:bg-violet-950/70`}
                title={l.title}
              >
                {l.label}
              </a>
            );
          }
          return (
            <span
              key={l.label}
              className={`${cls} bg-zinc-900 text-zinc-500 ring-zinc-800`}
              title={`${l.title} (coming soon)`}
            >
              {l.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function AccountDetails({ deal, derived, stages, onPatch, settings }) {
  const cell = (label, node, testid) => (
    <div className="space-y-1" data-testid={testid}>
      <div className="text-[10.5px] uppercase tracking-[0.14em] text-zinc-500 font-medium">
        {label}
      </div>
      <div className="text-[13px] text-zinc-100">{node}</div>
    </div>
  );

  return (
    <div>
      <h2 className="font-display text-base font-semibold text-zinc-100 mb-3">
        Account Details
      </h2>
      <div className="om-card border border-zinc-800 rounded-lg p-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5">
          {cell(
            "Owner",
            <OwnerSelector deal={deal} onPatch={onPatch} />,
            "detail-owner",
          )}
          {cell(
            "Pipeline Stage",
            <StageSelector deal={deal} stages={stages} onPatch={onPatch} />,
            "detail-stage",
          )}
          {cell(
            "Health",
            <HealthPill health={derived.health} />,
            "detail-health",
          )}
          {cell(
            "Priority",
            <PrioritySelector deal={deal} onPatch={onPatch} />,
            "detail-priority",
          )}

          {cell(
            "Deal Value",
            <span className="font-mono-ui tabular-nums">
              <InlineEdit
                value={deal.value}
                onSave={(v) => onPatch({ value: v })}
                numeric
                formatDisplay={(v) => formatFullMoney(v, settings)}
                className="text-zinc-100"
              />
            </span>,
            "detail-value",
          )}
          {cell(
            "Expected Close",
            <InlineEdit
              value={deal.expected_close}
              onSave={(v) => onPatch({ expected_close: v })}
              placeholder="—"
              className="text-zinc-100"
            />,
            "detail-expected",
          )}
          {cell(
            "Next Meeting",
            <InlineEdit
              value={deal.next_meeting}
              onSave={(v) => onPatch({ next_meeting: v })}
              placeholder="Not scheduled"
              className="text-zinc-100"
            />,
            "detail-meeting",
          )}
          {cell(
            "Next Task",
            <InlineEdit
              value={deal.next_task}
              onSave={(v) => onPatch({ next_task: v })}
              placeholder="—"
              className="text-zinc-100"
            />,
            "detail-task",
          )}

          {cell(
            "Relationship Score",
            <ScoreLabel value={derived.relationship} />,
            "detail-relationship",
          )}
          {cell(
            "Buying Score",
            <ScoreLabel value={derived.buying} suffix=" (auto)" />,
            "detail-buying",
          )}
          {cell(
            "Probability",
            <span className="font-mono-ui tabular-nums">
              {derived.probability}%
            </span>,
            "detail-probability",
          )}
          {cell(
            "Forecast",
            <ForecastSelector value="Pipeline" />,
            "detail-forecast",
          )}
        </div>
      </div>
    </div>
  );
}

function AboutBlock({ deal }) {
  return (
    <div data-testid="about-block">
      <h2 className="font-display text-base font-semibold text-zinc-100 mb-3">
        About {deal.title}
      </h2>
      <p className="text-[13.5px] text-zinc-300 leading-relaxed">
        {deal.description ||
          `No description yet. Add company context, positioning, and why this account matters for our GTM.`}
      </p>
    </div>
  );
}

function SnapshotBlock({ deal, derived }) {
  return (
    <div data-testid="snapshot-block">
      <h2 className="font-display text-base font-semibold text-zinc-100 mb-3">
        Account Snapshot
      </h2>
      <div className="om-card border border-zinc-800 rounded-lg p-5">
        <div className="flex items-center gap-5">
          <ScoreDonut
            value={derived.buying}
            label={`Buying Score\nout of 100`}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 flex-1">
            <SnapshotCell
              label="Health"
              value={derived.health}
              accent={
                derived.health === "Healthy"
                  ? "emerald"
                  : derived.health === "Moderate"
                    ? "amber"
                    : "rose"
              }
            />
            <SnapshotCell label="Current Stage" value={deal.stage} />
            <SnapshotCell
              label="Open Opportunity"
              value={deal.stage.startsWith("Closed") ? "0" : "1"}
            />
            <SnapshotCell
              label="Relationship Score"
              value={`${derived.relationship} / 100`}
              mono
            />
            <SnapshotCell
              label="Expected Close"
              value={deal.expected_close ? deal.expected_close : "—"}
              mono
            />
            <SnapshotCell
              label="Last Activity"
              value={derived.days === 0 ? "today" : `${derived.days}d ago`}
            />
            <SnapshotCell
              label="Next Meeting"
              value={deal.next_meeting || "Not scheduled"}
            />
            <SnapshotCell label="Owner" value={deal.owner || "Unassigned"} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TechStack({ deal }) {
  const items = deal.tech_stack || [];
  return (
    <div data-testid="tech-stack">
      <h2 className="font-display text-base font-semibold text-zinc-100 mb-3">
        Technology Stack{" "}
        <span className="ml-2 text-[12px] text-violet-300 hover:underline cursor-pointer">
          View all →
        </span>
      </h2>
      <div className="flex flex-wrap gap-2">
        {items.length === 0 && (
          <span className="text-[12px] text-zinc-500">
            No tech detected yet.
          </span>
        )}
        {items.map((t) => (
          <div
            key={t}
            className="w-9 h-9 rounded-md bg-orange-500 text-orange-950 text-[10px] font-bold flex items-center justify-center"
            title={t}
          >
            {t.charAt(0)}
            {t.charAt(1) || ""}
          </div>
        ))}
      </div>
    </div>
  );
}

function BuyingCommittee({ deal }) {
  const people = deal.buying_committee || [];
  return (
    <div data-testid="buying-committee">
      <h2 className="font-display text-base font-semibold text-zinc-100 mb-3">
        Buying Committee{" "}
        <span className="ml-2 text-[12px] text-violet-300 hover:underline cursor-pointer">
          View all →
        </span>
      </h2>
      {people.length === 0 && (
        <div className="text-[12px] text-zinc-500">
          No buying committee members added yet.
        </div>
      )}
      <div className="space-y-2">
        {people.map((p, i) => (
          <div
            key={i}
            className="om-card border border-zinc-800 rounded-lg p-3 flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-md bg-zinc-800 text-zinc-300 flex items-center justify-center text-[11px] font-semibold">
              {p.initials || p.name?.charAt(0) || "?"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] text-zinc-100 font-medium truncate">
                {p.name}
              </div>
              <div className="text-[11.5px] text-zinc-500">{p.role}</div>
            </div>
            <div className="flex items-center gap-2">
              {(p.tags || []).map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 ring-1 ring-inset ring-emerald-900/60"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="text-[11px] text-zinc-500 tabular-nums w-32 text-right">
              {p.meetings ? `${p.meetings} meetings` : ""}
              {p.last_seen ? ` · ${p.last_seen}` : ""}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentActivity({ deal }) {
  const items = deal.recent_activity || [];
  return (
    <div data-testid="recent-activity">
      <h2 className="font-display text-base font-semibold text-zinc-100 mb-3">
        Recent Activity{" "}
        <span className="ml-2 text-[12px] text-violet-300 hover:underline cursor-pointer">
          View all →
        </span>
      </h2>
      {items.length === 0 && (
        <div className="text-[12px] text-zinc-500">
          No activity captured yet.
        </div>
      )}
      <div className="om-card border border-zinc-800 rounded-lg divide-y divide-zinc-900">
        {items.map((a, i) => (
          <div
            key={i}
            className="grid grid-cols-[110px_1fr_140px_80px_60px] gap-4 items-center px-4 py-3 text-[12.5px]"
          >
            <div className="text-zinc-400">{a.source}</div>
            <div className="text-zinc-100 truncate">{a.label}</div>
            <div className="text-zinc-500 truncate">{a.detail}</div>
            <div className="text-zinc-500 tabular-nums text-right">
              {a.when}
            </div>
            <a
              href="#"
              className="text-violet-300 hover:underline text-[12px] justify-self-end inline-flex items-center gap-0.5"
            >
              Open <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickActions({ deal, stages, onPatch }) {
  const actions = [
    { key: "meeting", label: "Prepare Meeting", primary: true, icon: Calendar },
    { key: "outreach", label: "Start Outreach", icon: Rocket },
    { key: "task", label: "Create Task", icon: ListChecks },
  ];
  return (
    <div
      className="om-card border border-zinc-800 rounded-lg p-4 space-y-2"
      data-testid="quick-actions"
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-[10.5px] uppercase tracking-[0.14em] text-zinc-500 font-medium">
          Quick actions
        </h3>
      </div>
      {actions.map((a) => (
        <Button
          key={a.key}
          data-testid={`qa-${a.key}`}
          className={
            a.primary
              ? "w-full h-9 bg-violet-600 hover:bg-violet-500 text-white text-[12.5px] font-medium gap-2"
              : "w-full h-9 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-800 text-[12.5px] font-medium gap-2"
          }
          onClick={() => toast.info(`"${a.label}" — coming soon`)}
        >
          <a.icon className="w-3.5 h-3.5" />
          {a.label}
        </Button>
      ))}
      <OwnerAssign deal={deal} onPatch={onPatch} />
      <StageMove deal={deal} stages={stages} onPatch={onPatch} />
      <Button
        className="w-full h-9 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-800 text-[12.5px] font-medium gap-2"
        onClick={() => toast.info("CRM sync — coming soon")}
      >
        <ExternalLink className="w-3.5 h-3.5" /> Open CRM
      </Button>
    </div>
  );
}

function OwnerAssign({ deal, onPatch }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          data-testid="qa-assign-owner"
          className="w-full h-9 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-800 rounded-md text-[12.5px] font-medium gap-2 flex items-center justify-center"
        >
          <UserCircle2 className="w-3.5 h-3.5" /> Assign Owner
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="bg-zinc-950 border border-zinc-800 text-zinc-200"
      >
        <DropdownMenuLabel className="text-zinc-500 text-[10px] tracking-wider">
          ASSIGN OWNER
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-zinc-800" />
        {OWNERS.map((o) => (
          <DropdownMenuItem
            key={o.name}
            onClick={() =>
              onPatch({
                owner: o.name,
                owner_initials: o.initials,
                owner_color: o.color,
              })
            }
            className="text-[12px] gap-2"
          >
            <span
              className={`w-4 h-4 rounded ${AVATAR_COLORS[o.color]} text-[9px] font-semibold flex items-center justify-center`}
            >
              {o.initials}
            </span>
            {o.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function StageMove({ deal, stages, onPatch }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          data-testid="qa-move-stage"
          className="w-full h-9 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-800 rounded-md text-[12.5px] font-medium gap-2 flex items-center justify-center"
        >
          <ArrowUpRight className="w-3.5 h-3.5" /> Move Stage
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="bg-zinc-950 border border-zinc-800 text-zinc-200 max-h-72 overflow-y-auto om-scroll"
      >
        <DropdownMenuLabel className="text-zinc-500 text-[10px] tracking-wider">
          STAGE
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-zinc-800" />
        {stages.map((s) => (
          <DropdownMenuItem
            key={s.id}
            onClick={() => onPatch({ stage: s.name })}
            className={`text-[12px] gap-2 ${s.name === deal.stage ? "text-violet-300" : "text-zinc-200"}`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${STAGE_COLORS[s.color]?.dot || "bg-zinc-500"}`}
            />
            {s.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function HealthCard({ derived, deal }) {
  const health = derived.health;
  const status =
    health === "Healthy"
      ? { label: "Strong", color: "text-emerald-300", bar: "bg-emerald-500" }
      : health === "Moderate"
        ? { label: "Moderate", color: "text-amber-300", bar: "bg-amber-500" }
        : { label: "At risk", color: "text-rose-300", bar: "bg-rose-500" };
  const score = Math.round(derived.buying * 0.5 + derived.relationship * 0.5);
  const factors = [
    { label: "Fit", value: 70 },
    {
      label: "Engagement",
      value: Math.min(100, deal.email_count * 8 + deal.task_count * 6),
    },
    { label: "Momentum", value: derived.days > 30 ? 30 : 80 },
    { label: "Risk", value: 100 - derived.probability },
  ];
  const positive = factors.reduce(
    (max, f) => (f.value > max.value && f.label !== "Risk" ? f : max),
    factors[0],
  );
  const risk = factors.reduce(
    (max, f) => (f.label === "Risk" && f.value > max.value ? f : max),
    { label: "None", value: 0 },
  );
  return (
    <div
      className="om-card border border-zinc-800 rounded-lg p-4"
      data-testid="health-card"
    >
      <h3 className="text-[10.5px] uppercase tracking-[0.14em] text-zinc-500 font-medium mb-3">
        Account health
      </h3>
      <div className="flex items-baseline gap-2">
        <div className="font-display text-4xl font-semibold text-zinc-100 tabular-nums">
          {score}
        </div>
        <div className={`text-[12px] font-medium ${status.color}`}>
          {status.label}
        </div>
      </div>
      <div className="mt-3 w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
        <div
          className={`${status.bar} h-full transition-all`}
          style={{ width: `${score}%` }}
        />
      </div>
      <div className="mt-4 space-y-2">
        {factors.map((f) => {
          const isRisk = f.label === "Risk";
          const barColor = isRisk ? "bg-rose-500/70" : "bg-violet-500/70";
          return (
            <div
              key={f.label}
              className="grid grid-cols-[80px_1fr_36px] items-center gap-2 text-[11px]"
            >
              <div className={`${isRisk ? "text-rose-300" : "text-zinc-400"}`}>
                {f.label}
              </div>
              <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                <div
                  className={`${barColor} h-full`}
                  style={{ width: `${Math.min(100, f.value)}%` }}
                />
              </div>
              <div className="text-right font-mono-ui text-zinc-500 tabular-nums">
                {Math.round(f.value)}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-3 border-t border-zinc-900 space-y-2 text-[11.5px]">
        <div>
          <span className="text-emerald-400 font-semibold">Top positive</span>{" "}
          <span className="text-zinc-400">
            {positive.label} ({Math.round(positive.value)})
          </span>
        </div>
        <div>
          <span className="text-rose-400 font-semibold">Top risk</span>{" "}
          <span className="text-zinc-400">
            {risk.label} ({Math.round(risk.value)})
          </span>
        </div>
      </div>
    </div>
  );
}

function OwnerSelector({ deal, onPatch }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="inline-flex items-center gap-1.5 hover:bg-zinc-800/50 rounded px-1 -mx-1"
          data-testid="owner-selector"
        >
          <span
            className={`w-4 h-4 rounded ${AVATAR_COLORS[deal.owner_color] || AVATAR_COLORS.teal} text-[9px] font-semibold flex items-center justify-center`}
          >
            {deal.owner_initials || (deal.owner || "?").charAt(0)}
          </span>
          <span className="text-zinc-100">{deal.owner}</span>
          <ChevronDown className="w-3 h-3 text-zinc-500" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="bg-zinc-950 border border-zinc-800 text-zinc-200"
      >
        {OWNERS.map((o) => (
          <DropdownMenuItem
            key={o.name}
            onClick={() =>
              onPatch({
                owner: o.name,
                owner_initials: o.initials,
                owner_color: o.color,
              })
            }
            className="text-[12px] gap-2"
          >
            <span
              className={`w-4 h-4 rounded ${AVATAR_COLORS[o.color]} text-[9px] font-semibold flex items-center justify-center`}
            >
              {o.initials}
            </span>
            {o.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function StageSelector({ deal, stages, onPatch }) {
  const cur = stages.find((s) => s.name === deal.stage);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="inline-flex items-center gap-1.5 hover:bg-zinc-800/50 rounded px-1 -mx-1"
          data-testid="stage-selector"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${STAGE_COLORS[cur?.color]?.dot || "bg-zinc-500"}`}
          />
          <span className="text-zinc-100">{deal.stage}</span>
          <ChevronDown className="w-3 h-3 text-zinc-500" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="bg-zinc-950 border border-zinc-800 text-zinc-200 max-h-72 overflow-y-auto om-scroll"
      >
        {stages.map((s) => (
          <DropdownMenuItem
            key={s.id}
            onClick={() => onPatch({ stage: s.name })}
            className="text-[12px] gap-2"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${STAGE_COLORS[s.color]?.dot || "bg-zinc-500"}`}
            />
            {s.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function PrioritySelector({ deal, onPatch }) {
  const priority = deal.priority || "Medium";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="inline-flex items-center gap-1.5 hover:bg-zinc-800/50 rounded px-1 -mx-1"
          data-testid="priority-selector"
        >
          <span
            className={`inline-flex items-center h-5 px-2 rounded-full text-[10.5px] font-medium ring-1 ring-inset ${PRIORITY_STYLES[priority]}`}
          >
            {priority}
          </span>
          <ChevronDown className="w-3 h-3 text-zinc-500" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="bg-zinc-950 border border-zinc-800 text-zinc-200"
      >
        {PRIORITY_OPTIONS.map((p) => (
          <DropdownMenuItem
            key={p}
            onClick={() => onPatch({ priority: p })}
            className="text-[12px]"
          >
            <span
              className={`inline-flex items-center h-5 px-2 rounded-full text-[10.5px] font-medium ring-1 ring-inset ${PRIORITY_STYLES[p]}`}
            >
              {p}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ForecastSelector({ value }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="inline-flex items-center gap-1.5 hover:bg-zinc-800/50 rounded px-1 -mx-1"
          data-testid="forecast-selector"
        >
          <span className="text-zinc-100">{value}</span>
          <ChevronDown className="w-3 h-3 text-zinc-500" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="bg-zinc-950 border border-zinc-800 text-zinc-200"
      >
        {["Pipeline", "Best Case", "Commit", "Closed"].map((v) => (
          <DropdownMenuItem key={v} className="text-[12px]">
            {v}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function HealthPill({ health }) {
  const style =
    health === "Healthy"
      ? "bg-emerald-950/60 text-emerald-300 ring-emerald-900/60"
      : health === "Moderate"
        ? "bg-amber-950/60 text-amber-300 ring-amber-900/60"
        : "bg-rose-950/60 text-rose-300 ring-rose-900/60";
  return (
    <span
      className={`inline-flex items-center h-5 px-2 rounded-full text-[10.5px] font-medium ring-1 ring-inset ${style}`}
    >
      {health}
    </span>
  );
}

function ScoreLabel({ value, suffix = "" }) {
  return (
    <span className="font-mono-ui tabular-nums">
      {value} / 100 <span className="text-zinc-500 text-[11px]">{suffix}</span>
    </span>
  );
}

function SnapshotCell({ label, value, mono, accent }) {
  const accentClass =
    accent === "emerald"
      ? "text-emerald-300"
      : accent === "amber"
        ? "text-amber-300"
        : accent === "rose"
          ? "text-rose-300"
          : "text-zinc-100";
  return (
    <div>
      <div className="text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">
        {label}
      </div>
      <div
        className={`mt-0.5 text-[13px] ${accentClass} ${mono ? "font-mono-ui tabular-nums" : ""}`}
      >
        {value}
      </div>
    </div>
  );
}

function ScoreDonut({ value, label }) {
  const stroke = 6;
  const size = 68;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const dash = (pct / 100) * c;
  return (
    <div className="flex items-center gap-3" data-testid="score-donut">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="#27272a"
            strokeWidth={stroke}
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke="url(#donut-grad)"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${dash} ${c}`}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="donut-grad" x1="0" x2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono-ui font-semibold text-zinc-100 tabular-nums">
          {value}
        </div>
      </div>
      <div className="text-[11px] text-zinc-500 whitespace-pre-line leading-tight">
        {label}
      </div>
    </div>
  );
}
