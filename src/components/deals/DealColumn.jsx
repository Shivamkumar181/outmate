import { useState } from "react";
import { toast } from "sonner";
import { MoreHorizontal, Pencil, Trash2, Palette } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  STAGE_COLORS,
  STAGE_COLOR_OPTIONS,
  formatMoney,
} from "@/lib/constants";
import { useSettings } from "@/context/SettingsContext";
import { stagesApi } from "@/lib/api";

export default function DealColumn({
  stage,
  count,
  total,
  allStages = [],
  onStagesChanged,
  children,
}) {
  const { settings } = useSettings();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(stage.name);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [fallback, setFallback] = useState("");

  const dot = STAGE_COLORS[stage.color]?.dot || "bg-zinc-500";
  const testid = `stage-column-${stage.name.toLowerCase().replace(/\s+/g, "-")}`;

  const eligibleFallbacks = allStages.filter(
    (s) => s.id !== stage.id && s.active && !s.terminal,
  );

  const commitRename = async () => {
    const trimmed = name.trim();
    setEditing(false);
    if (!trimmed || trimmed === stage.name) {
      setName(stage.name);
      return;
    }
    try {
      await stagesApi.update(stage.id, { name: trimmed });
      toast.success(`Stage renamed to "${trimmed}"`);
      onStagesChanged?.();
    } catch {
      toast.error("Could not rename stage");
      setName(stage.name);
    }
  };

  const changeColor = async (color) => {
    try {
      await stagesApi.update(stage.id, { color });
      onStagesChanged?.();
    } catch {
      toast.error("Could not change color");
    }
  };

  const openDeleteConfirm = () => {
    setFallback(eligibleFallbacks[0]?.name || "Qualified");
    setConfirmOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await stagesApi.remove(stage.id, fallback);
      toast.success(`Stage removed — deals moved to ${fallback}`);
      onStagesChanged?.();
    } finally {
      setConfirmOpen(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-[300px] shrink-0 flex flex-col om-col rounded-xl bg-gradient-to-b from-zinc-900/95 to-zinc-950/95 border border-zinc-800/60 hover:border-zinc-700/80 transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-violet-500/5 backdrop-blur-sm"
      data-testid={testid}
    >
      <div className="px-3 pt-3 pb-2 flex items-center gap-2 group relative">
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`w-2 h-2 rounded-full ${dot} shadow-lg shadow-black/30`}
        />
        {editing ? (
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={commitRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                commitRename();
              }
              if (e.key === "Escape") {
                setName(stage.name);
                setEditing(false);
              }
            }}
            className="flex-1 min-w-0 bg-transparent text-[12.5px] font-medium text-zinc-100 outline-none focus:bg-zinc-900/50 rounded px-1 py-0.5 border border-violet-500/30 focus:border-violet-500/50 transition-colors"
            data-testid={`${testid}-rename-input`}
          />
        ) : (
          <h3 className="text-[12.5px] font-medium text-zinc-200 tracking-tight truncate flex-1">
            {stage.name}
          </h3>
        )}
        <span className="text-[10.5px] font-medium text-zinc-500 tabular-nums bg-zinc-900/50 px-2 py-0.5 rounded-full border border-zinc-800/50">
          {count}
        </span>

        {!stage.terminal && !editing && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                data-testid={`${testid}-menu`}
                className="w-6 h-6 rounded-lg hover:bg-zinc-800/80 text-zinc-500 hover:text-zinc-200 opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center hover:scale-110"
                title="Stage options"
              >
                <MoreHorizontal className="w-3.5 h-3.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-zinc-950/95 backdrop-blur-sm border border-zinc-800 text-zinc-200 w-44 shadow-2xl shadow-black/50"
            >
              <DropdownMenuLabel className="text-zinc-500 text-[10px] tracking-wider">
                STAGE
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-zinc-800" />
              <DropdownMenuItem
                className="gap-2 hover:bg-zinc-800 transition-colors"
                onClick={() => setEditing(true)}
                data-testid={`${testid}-rename`}
              >
                <Pencil className="w-3.5 h-3.5" /> Rename
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger className="gap-2 hover:bg-zinc-800 transition-colors">
                  <Palette className="w-3.5 h-3.5" /> Change color
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="bg-zinc-950/95 backdrop-blur-sm border border-zinc-800 grid grid-cols-6 p-2 gap-1 shadow-2xl shadow-black/50">
                  {STAGE_COLOR_OPTIONS.map((c) => (
                    <motion.button
                      key={c}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => changeColor(c)}
                      className={`w-5 h-5 rounded-full ${STAGE_COLORS[c].bar} hover:ring-2 ring-white/40 transition-all duration-200 shadow-lg`}
                      data-testid={`${testid}-color-${c}`}
                      title={c}
                    />
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator className="bg-zinc-800" />
              <DropdownMenuItem
                className="gap-2 text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors"
                onClick={openDeleteConfirm}
                data-testid={`${testid}-delete`}
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete stage
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        <span className="ml-auto text-[11px] text-zinc-500 font-mono-ui tabular-nums bg-zinc-900/50 px-2 py-0.5 rounded border border-zinc-800/50">
          {formatMoney(total, settings)}
        </span>
      </div>
      <div className="px-3 text-[9px] font-medium text-zinc-600 tracking-[0.14em] mb-1 flex items-center gap-1">
        <span className="w-1 h-1 rounded-full bg-zinc-700/50" />
        TOTAL VALUE
      </div>
      <div className="px-1 relative">{children}</div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="bg-zinc-950/95 backdrop-blur-sm border border-zinc-800 text-zinc-100 shadow-2xl shadow-black/50">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-lg">
              Delete stage &ldquo;{stage.name}&rdquo;?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400 text-sm">
              {count > 0
                ? `${count} deal${count === 1 ? "" : "s"} currently in this stage will be moved to the fallback stage you choose below.`
                : "This stage has no deals, so no data will be moved."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {count > 0 && (
            <div className="space-y-1.5 pt-2">
              <label className="text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
                Move existing deals to
              </label>
              <Select value={fallback} onValueChange={setFallback}>
                <SelectTrigger
                  className="bg-zinc-900/80 border-zinc-800 hover:border-violet-500/30 transition-colors"
                  data-testid={`${testid}-fallback-select`}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-950/95 backdrop-blur-sm border-zinc-800 text-zinc-200 shadow-2xl shadow-black/50">
                  {eligibleFallbacks.map((s) => (
                    <SelectItem key={s.id} value={s.name}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel
              className="bg-zinc-900/80 border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:text-white transition-colors"
              data-testid={`${testid}-cancel-delete`}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white shadow-lg shadow-rose-900/30 transition-all duration-200"
              data-testid={`${testid}-confirm-delete`}
            >
              Delete stage
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
}
