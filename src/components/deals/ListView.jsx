import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Trash2,
  Columns3,
  ArrowDownUp,
} from "lucide-react";
import InlineEdit from "./InlineEdit";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import {
  STAGE_COLORS,
  SOURCE_STYLES,
  SOURCE_OPTIONS,
  AVATAR_COLORS,
  OWNERS,
  formatMoney,
  ageDays,
} from "@/lib/constants";
import { useSettings } from "@/context/SettingsContext";

const ALL_COLUMNS = [
  { key: "title", label: "Deal", sortable: true, defaultOn: true },
  { key: "company", label: "Company", sortable: true, defaultOn: true },
  { key: "stage", label: "Stage", sortable: true, defaultOn: true },
  { key: "owner", label: "Owner", sortable: true, defaultOn: true },
  { key: "source", label: "Source", sortable: true, defaultOn: true },
  {
    key: "value",
    label: "Value",
    sortable: true,
    defaultOn: true,
    align: "right",
  },
  { key: "age", label: "Age", sortable: true, defaultOn: true, align: "right" },
  { key: "next_step", label: "Next step", sortable: false, defaultOn: true },
];

export default function ListView({ deals, stages, onUpdate, onDelete }) {
  const { settings } = useSettings();
  const [sort, setSort] = useState({ key: "value", dir: "desc" });
  const [visibleCols, setVisibleCols] = useState(() =>
    Object.fromEntries(ALL_COLUMNS.map((c) => [c.key, c.defaultOn])),
  );

  const shownColumns = useMemo(
    () => ALL_COLUMNS.filter((c) => visibleCols[c.key]),
    [visibleCols],
  );

  const sortedDeals = useMemo(() => {
    const list = [...deals];
    list.sort((a, b) => {
      let av, bv;
      switch (sort.key) {
        case "title":
          av = a.title || "";
          bv = b.title || "";
          break;
        case "company":
          av = a.company || "";
          bv = b.company || "";
          break;
        case "stage":
          av = a.stage || "";
          bv = b.stage || "";
          break;
        case "owner":
          av = a.owner || "";
          bv = b.owner || "";
          break;
        case "source":
          av = a.source || "";
          bv = b.source || "";
          break;
        case "value":
          av = Number(a.value) || 0;
          bv = Number(b.value) || 0;
          break;
        case "age":
          av = ageDays(a.created_at);
          bv = ageDays(b.created_at);
          break;
        default:
          return 0;
      }
      if (av < bv) return sort.dir === "asc" ? -1 : 1;
      if (av > bv) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [deals, sort]);

  const toggleSort = (key) => {
    setSort((prev) => {
      if (prev.key === key)
        return { key, dir: prev.dir === "asc" ? "desc" : "asc" };
      return { key, dir: "asc" };
    });
  };

  return (
    <div className="flex-1 flex flex-col min-h-0" data-testid="list-view">
      {/* Toolbar */}
      <div className="px-6 py-3 border-b border-zinc-900 flex items-center gap-3">
        <div className="text-[12px] text-zinc-400">
          <span className="text-zinc-200 font-medium tabular-nums">
            {sortedDeals.length}
          </span>{" "}
          deals
        </div>
        <div className="ml-auto flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                data-testid="list-columns-button"
                className="h-8 px-2.5 flex items-center gap-1.5 rounded-md bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-[12px] text-zinc-300"
              >
                <Columns3 className="w-3.5 h-3.5" /> Columns
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-zinc-950 border border-zinc-800 text-zinc-200 w-48"
            >
              <DropdownMenuLabel className="text-zinc-500 text-[10px] tracking-wider">
                VISIBLE COLUMNS
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-zinc-800" />
              {ALL_COLUMNS.map((c) => (
                <DropdownMenuCheckboxItem
                  key={c.key}
                  checked={!!visibleCols[c.key]}
                  onCheckedChange={(v) =>
                    setVisibleCols((prev) => ({ ...prev, [c.key]: v }))
                  }
                  className="text-[12px]"
                  data-testid={`list-col-toggle-${c.key}`}
                >
                  {c.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto om-scroll">
        <table className="w-full text-[12.5px] border-collapse">
          <thead className="sticky top-0 bg-[#09090b] z-10">
            <tr className="border-b border-zinc-900">
              {shownColumns.map((c) => (
                <th
                  key={c.key}
                  onClick={c.sortable ? () => toggleSort(c.key) : undefined}
                  className={[
                    "px-4 py-2.5 text-[10.5px] tracking-[0.14em] text-zinc-500 font-medium uppercase select-none",
                    c.sortable ? "cursor-pointer hover:text-zinc-300" : "",
                    c.align === "right" ? "text-right" : "text-left",
                  ].join(" ")}
                  data-testid={`list-col-${c.key}`}
                >
                  <span className="inline-flex items-center gap-1">
                    {c.label}
                    {c.sortable &&
                      sort.key === c.key &&
                      (sort.dir === "asc" ? (
                        <ChevronUp className="w-3 h-3" />
                      ) : (
                        <ChevronDown className="w-3 h-3" />
                      ))}
                    {c.sortable && sort.key !== c.key && (
                      <ArrowDownUp className="w-2.5 h-2.5 opacity-30" />
                    )}
                  </span>
                </th>
              ))}
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {sortedDeals.length === 0 && (
              <tr>
                <td
                  colSpan={shownColumns.length + 1}
                  className="text-center text-zinc-500 py-16 text-[13px]"
                >
                  No deals match this view.
                </td>
              </tr>
            )}
            {sortedDeals.map((deal) => (
              <ListRow
                key={deal.id}
                deal={deal}
                stages={stages}
                shownColumns={shownColumns}
                settings={settings}
                onUpdate={(patch) => onUpdate(deal.id, patch)}
                onDelete={() => onDelete(deal.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ListRow({ deal, stages, shownColumns, settings, onUpdate, onDelete }) {
  const currentStage = stages.find((s) => s.name === deal.stage);
  const dotClass = STAGE_COLORS[currentStage?.color]?.dot || "bg-zinc-500";
  const testidBase = `list-row-${deal.id}`;
  return (
    <tr
      className="border-b border-zinc-900 hover:bg-zinc-900/30 transition-colors"
      data-testid={testidBase}
    >
      {shownColumns.map((c) => (
        <td
          key={c.key}
          className={`px-4 py-2.5 ${c.align === "right" ? "text-right" : ""}`}
        >
          {renderCell(c.key, deal, {
            onUpdate,
            onDelete,
            stages,
            dotClass,
            testidBase,
            settings,
          })}
        </td>
      ))}
      <td className="w-10 text-right pr-3">
        <button
          onClick={onDelete}
          data-testid={`${testidBase}-delete`}
          className="opacity-0 group-hover:opacity-100 hover:opacity-100 hover:text-rose-400 text-zinc-600 transition-opacity"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </td>
    </tr>
  );
}

function renderCell(key, deal, ctx) {
  const { onUpdate, stages, dotClass, testidBase, settings } = ctx;
  switch (key) {
    case "title":
      return (
        <InlineEdit
          value={deal.title}
          onSave={(v) => v && onUpdate({ title: v })}
          className="text-zinc-100 font-medium"
          testid={`${testidBase}-title`}
        />
      );
    case "company":
      return (
        <InlineEdit
          value={deal.company}
          onSave={(v) => onUpdate({ company: v })}
          className="text-zinc-300"
          testid={`${testidBase}-company`}
        />
      );
    case "stage":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="inline-flex items-center gap-1.5 h-6 pl-1.5 pr-2 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-300 hover:border-zinc-700"
              data-testid={`${testidBase}-stage`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
              <span className="truncate max-w-[140px]">{deal.stage}</span>
              <ChevronDown className="w-3 h-3 text-zinc-500" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="bg-zinc-950 border border-zinc-800 text-zinc-200"
          >
            {stages.map((s) => (
              <DropdownMenuItem
                key={s.id}
                onClick={() => onUpdate({ stage: s.name })}
                className="text-[12px] gap-2"
                data-testid={`${testidBase}-stage-option-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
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
    case "owner":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="inline-flex items-center gap-1.5 rounded px-1 -mx-1 hover:bg-zinc-800/60"
              data-testid={`${testidBase}-owner`}
            >
              <span
                className={`w-4 h-4 rounded ${AVATAR_COLORS[deal.owner_color] || AVATAR_COLORS.teal} text-[9px] font-semibold flex items-center justify-center`}
              >
                {deal.owner_initials || (deal.owner || "?").charAt(0)}
              </span>
              <span className="text-zinc-200">
                {deal.owner || "Unassigned"}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-zinc-950 border border-zinc-800 text-zinc-200">
            {OWNERS.map((o) => (
              <DropdownMenuItem
                key={o.name}
                onClick={() =>
                  onUpdate({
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
    case "source":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button data-testid={`${testidBase}-source`}>
              <span
                className={`inline-flex items-center h-5 px-2 rounded-full text-[10.5px] font-medium ${SOURCE_STYLES[deal.source] || SOURCE_STYLES["Cold Email"]}`}
              >
                {deal.source}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-zinc-950 border border-zinc-800 text-zinc-200">
            {SOURCE_OPTIONS.map((s) => (
              <DropdownMenuItem
                key={s}
                onClick={() => onUpdate({ source: s })}
                className="text-[12px]"
              >
                <span
                  className={`inline-flex items-center h-5 px-2 rounded-full text-[10.5px] font-medium ${SOURCE_STYLES[s]}`}
                >
                  {s}
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    case "value":
      return (
        <div className="font-mono-ui tabular-nums text-zinc-100">
          <InlineEdit
            value={deal.value}
            onSave={(v) => onUpdate({ value: v })}
            numeric
            align="right"
            testid={`${testidBase}-value`}
            formatDisplay={(v) => formatMoney(v, settings)}
          />
        </div>
      );
    case "age":
      return (
        <span className="text-zinc-400 tabular-nums font-mono-ui">
          {ageDays(deal.created_at)}d
        </span>
      );
    case "next_step":
      return (
        <InlineEdit
          value={deal.next_step}
          onSave={(v) => onUpdate({ next_step: v })}
          placeholder="Add next step"
          className="text-zinc-300"
          testid={`${testidBase}-next-step`}
        />
      );
    default:
      return null;
  }
}
