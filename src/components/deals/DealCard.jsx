import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MoreHorizontal,
  ChevronDown,
  Mail,
  CheckSquare,
  Clock,
  Trash2,
  Minimize2,
  Maximize2,
  ArrowUpRight,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import InlineEdit from "./InlineEdit";
import {
  STAGE_COLORS,
  SOURCE_STYLES,
  SOURCE_OPTIONS,
  AVATAR_COLORS,
  OWNERS,
  formatMoney,
  formatFullMoney,
  formatDate,
  ageLabel,
} from "@/lib/constants";
import { useSettings } from "@/context/SettingsContext";

export default function DealCard({ deal, stages = [], onUpdate, onDelete }) {
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [sizeOverride, setSizeOverride] = useState(null);
  useEffect(() => {
    setSizeOverride(null);
  }, [settings.default_card_size]);
  const isShort =
    (sizeOverride ?? settings.default_card_size ?? "expanded") === "short";

  const fields = settings.card_fields || {};
  const notesLabel = settings.notes_label || "Notes";
  const currentStage = stages.find((s) => s.name === deal.stage);
  const dotClass = STAGE_COLORS[currentStage?.color]?.dot || "bg-zinc-500";
  const sourceClass = SOURCE_STYLES[deal.source] || SOURCE_STYLES["Cold Email"];
  const avatarClass = AVATAR_COLORS[deal.owner_color] || AVATAR_COLORS.teal;
  const testidBase = `deal-card-${deal.id}`;

  const toggleSize = (e) => {
    e.stopPropagation();
    setSizeOverride(isShort ? "expanded" : "short");
  };
  const openWorkspace = (e) => {
    e?.stopPropagation();
    navigate(`/accounts/${deal.id}`);
  };

  const OwnerControl = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          onMouseDown={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 rounded px-1 -mx-1 hover:bg-zinc-800/60 max-w-full"
          data-testid={`${testidBase}-owner`}
        >
          <span
            className={`w-4 h-4 rounded ${AVATAR_COLORS[deal.owner_color] || AVATAR_COLORS.teal} text-[9px] font-semibold flex items-center justify-center`}
          >
            {deal.owner_initials || (deal.owner || "?").charAt(0)}
          </span>
          <span className="truncate text-zinc-200">
            {deal.owner || "Unassigned"}
          </span>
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
              onUpdate({
                owner: o.name,
                owner_initials: o.initials,
                owner_color: o.color,
              })
            }
            className="text-[12px] gap-2"
            data-testid={`${testidBase}-owner-option-${o.name.toLowerCase().replace(/\s+/g, "-")}`}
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

  const SourceControl = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          onMouseDown={(e) => e.stopPropagation()}
          data-testid={`${testidBase}-source`}
        >
          <span
            className={`inline-flex items-center h-5 px-2 rounded-full text-[10.5px] font-medium ${sourceClass}`}
          >
            {deal.source}
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="bg-zinc-950 border border-zinc-800 text-zinc-200"
      >
        <DropdownMenuLabel className="text-zinc-500 text-[10px] tracking-wider">
          SOURCE
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-zinc-800" />
        {SOURCE_OPTIONS.map((s) => (
          <DropdownMenuItem
            key={s}
            onClick={() => onUpdate({ source: s })}
            className="text-[12px] gap-2"
            data-testid={`${testidBase}-source-option-${s.toLowerCase().replace(/\s+/g, "-")}`}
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

  const StageBadge = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          onMouseDown={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 h-6 pl-1.5 pr-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-[10.5px] font-medium text-zinc-300 hover:border-zinc-700"
          data-testid={`${testidBase}-stage-badge`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
          <span className="truncate max-w-[130px]">{deal.stage}</span>
          <ChevronDown className="w-3 h-3 text-zinc-500" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="bg-zinc-950 border border-zinc-800 text-zinc-200 max-h-72 overflow-y-auto om-scroll"
      >
        <DropdownMenuLabel className="text-zinc-500 text-[10px] tracking-wider">
          MOVE TO STAGE
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-zinc-800" />
        {stages.map((s) => (
          <DropdownMenuItem
            key={s.id}
            onClick={() => onUpdate({ stage: s.name })}
            className={`text-[12px] gap-2 ${s.name === deal.stage ? "text-violet-300" : "text-zinc-200"}`}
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

  const NotesRow = fields.signal && (
    <div
      className="flex items-center gap-2 rounded-md bg-zinc-900/60 border border-zinc-800/70 px-2 py-1.5"
      data-testid={`${testidBase}-notes-row`}
    >
      {settings.signal_display !== "text_only" && (
        <span className="text-[9.5px] font-semibold tracking-[0.14em] text-violet-300 uppercase shrink-0">
          {notesLabel}
        </span>
      )}
      <div className="flex-1 min-w-0 text-[11.5px] text-zinc-300 truncate">
        <InlineEdit
          value={deal.signal}
          onSave={(v) => onUpdate({ signal: v })}
          placeholder="Add a note"
          testid={`${testidBase}-signal`}
        />
      </div>
    </div>
  );

  const Header = (
    <div className="flex items-start gap-3">
      <button
        onMouseDown={(e) => e.stopPropagation()}
        onClick={openWorkspace}
        className={`w-7 h-7 rounded-md ${avatarClass} flex items-center justify-center text-[12px] font-semibold shrink-0 hover:ring-2 ring-white/20 transition-shadow`}
        title="Open account workspace"
        data-testid={`${testidBase}-avatar-badge`}
      >
        {(deal.title || "?").charAt(0).toUpperCase()}
      </button>
      <div className="flex-1 min-w-0">
        <InlineEdit
          value={deal.title}
          onSave={(v) => v && onUpdate({ title: v })}
          className="font-display text-[14.5px] font-semibold text-zinc-100 leading-tight"
          testid={`${testidBase}-title`}
        />
      </div>
      <div className="flex items-center gap-0.5 shrink-0">
        <button
          onMouseDown={(e) => e.stopPropagation()}
          onClick={openWorkspace}
          data-testid={`${testidBase}-open`}
          className="w-6 h-6 rounded hover:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-violet-300 opacity-70 group-hover:opacity-100"
          title="Open account workspace"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
        <button
          onMouseDown={(e) => e.stopPropagation()}
          onClick={toggleSize}
          data-testid={`${testidBase}-size-toggle`}
          className="w-6 h-6 rounded hover:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-200 opacity-80"
          title={isShort ? "Expand card" : "Collapse card"}
        >
          {isShort ? (
            <Maximize2 className="w-3.5 h-3.5" />
          ) : (
            <Minimize2 className="w-3.5 h-3.5" />
          )}
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              onMouseDown={(e) => e.stopPropagation()}
              className="w-6 h-6 rounded hover:bg-zinc-800 flex items-center justify-center text-zinc-500 opacity-70 group-hover:opacity-100"
              data-testid={`${testidBase}-menu`}
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="bg-zinc-950 border border-zinc-800 text-zinc-200 w-44"
          >
            <DropdownMenuLabel className="text-zinc-500 text-[10px] tracking-wider">
              ACTIONS
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-zinc-800" />
            <DropdownMenuItem
              className="gap-2"
              onClick={openWorkspace}
              data-testid={`${testidBase}-open-workspace`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" /> Open workspace
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-rose-400 focus:bg-rose-950/40 focus:text-rose-300 gap-2"
              onClick={() => onDelete()}
              data-testid={`${testidBase}-delete`}
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete deal
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );

  if (isShort) {
    return (
      <div
        className="om-card border border-zinc-800/80 hover:border-zinc-700 rounded-lg px-3 py-2.5 transition-colors relative group"
        data-testid={testidBase}
        data-card-size="short"
      >
        {Header}
        <div className="mt-2 flex items-center justify-between gap-2">
          {StageBadge}
          <div
            className="font-mono-ui text-[12.5px] font-semibold text-zinc-100 tabular-nums"
            title={formatFullMoney(deal.value, settings)}
          >
            <InlineEdit
              value={deal.value}
              onSave={(v) => onUpdate({ value: v })}
              numeric
              align="right"
              testid={`${testidBase}-value`}
              formatDisplay={(v) => formatMoney(v, settings)}
            />
          </div>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-2 text-[11.5px]">
          <div className="min-w-0">{OwnerControl}</div>
          <div className="shrink-0">{SourceControl}</div>
        </div>
        {NotesRow && <div className="mt-2">{NotesRow}</div>}
      </div>
    );
  }

  const rows = [
    fields.company && {
      key: "company",
      label: "Company",
      node: (
        <InlineEdit
          value={deal.company}
          onSave={(v) => onUpdate({ company: v })}
          className="text-zinc-200"
          testid={`${testidBase}-company`}
        />
      ),
    },
    fields.contact && {
      key: "contact",
      label: "Contact",
      node: (
        <InlineEdit
          value={deal.contact}
          onSave={(v) => onUpdate({ contact: v })}
          className="text-zinc-200"
          testid={`${testidBase}-contact`}
        />
      ),
    },
    fields.owner && { key: "owner", label: "Owner", node: OwnerControl },
    fields.source && { key: "source", label: "Source", node: SourceControl },
  ].filter(Boolean);

  return (
    <div
      className="om-card border border-zinc-800/80 hover:border-zinc-700 rounded-lg p-3 transition-colors relative group"
      data-testid={testidBase}
      data-card-size="expanded"
    >
      {Header}
      <div className="mt-2 flex items-center justify-between gap-2">
        {StageBadge}
        <div
          className="text-right shrink-0"
          title={formatFullMoney(deal.value, settings)}
        >
          <div className="text-[9.5px] font-medium tracking-[0.14em] text-zinc-600">
            VALUE
          </div>
          <div className="font-mono-ui text-[13.5px] font-semibold text-zinc-100 tabular-nums">
            <InlineEdit
              value={deal.value}
              onSave={(v) => onUpdate({ value: v })}
              numeric
              align="right"
              testid={`${testidBase}-value`}
              formatDisplay={(v) => formatMoney(v, settings)}
            />
          </div>
        </div>
      </div>
      {rows.length > 0 && <div className="my-3 h-px bg-zinc-800/60" />}
      {rows.length > 0 && (
        <div className="space-y-1.5 text-[12px]">
          {rows.map((row) => (
            <Row key={row.key} label={row.label}>
              {row.node}
            </Row>
          ))}
        </div>
      )}
      {NotesRow && <div className="mt-3">{NotesRow}</div>}
      {(fields.dates || fields.emails || fields.tasks || fields.age) && (
        <div className="mt-3 pt-2.5 border-t border-zinc-800/60 flex items-center justify-between">
          {fields.dates ? (
            <div className="flex flex-col leading-tight">
              <div className="text-[10px] text-zinc-500 tabular-nums">
                <span className="text-zinc-600 mr-1">Created</span>
                {formatDate(deal.created_at, settings)}
              </div>
              <div className="text-[10px] text-zinc-500 tabular-nums">
                <span className="text-zinc-600 mr-1">Updated</span>
                {formatDate(deal.updated_at, settings)}
              </div>
            </div>
          ) : (
            <div />
          )}
          <div className="flex items-center gap-2.5 text-zinc-500">
            {fields.emails && (
              <FooterCounter
                icon={Mail}
                value={deal.email_count}
                testid={`${testidBase}-emails`}
                label="emails"
              />
            )}
            {fields.tasks && (
              <FooterCounter
                icon={CheckSquare}
                value={deal.task_count}
                testid={`${testidBase}-tasks`}
                label="tasks"
              />
            )}
            {fields.age && (
              <FooterCounter
                icon={Clock}
                value={ageLabel(deal.created_at)}
                testid={`${testidBase}-age`}
                label="age"
                mono
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[10.5px] text-zinc-500 tracking-wider uppercase w-16 shrink-0">
        {label}
      </span>
      <div className="flex-1 min-w-0 text-right text-zinc-200 truncate">
        {children}
      </div>
    </div>
  );
}

function FooterCounter({ icon: Icon, value, testid, label, mono }) {
  return (
    <span
      className="inline-flex items-center gap-1 text-[10.5px]"
      data-testid={testid}
      title={label}
    >
      <Icon className="w-3 h-3" strokeWidth={1.75} />
      <span className={mono ? "font-mono-ui tabular-nums" : "tabular-nums"}>
        {value ?? 0}
      </span>
    </span>
  );
}
