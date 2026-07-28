import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SOURCE_OPTIONS, OWNERS } from "@/lib/constants";

export default function NewDealDialog({
  open,
  onOpenChange,
  onCreate,
  stages = [],
}) {
  const firstStage = stages[0]?.name || "New Signal";
  const empty = {
    title: "",
    company: "",
    contact: "",
    owner: OWNERS[0].name,
    owner_initials: OWNERS[0].initials,
    owner_color: OWNERS[0].color,
    source: "Cold Email",
    quick_note: "",
    signal: "",
    next_step: "",
    stage: firstStage,
    value: 0,
  };
  const [form, setForm] = useState(empty);
  const setField = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    setForm((f) => ({ ...f, stage: firstStage }));
  }, [firstStage, open]);

  const submit = () => {
    if (!form.title.trim()) return;
    onCreate({ ...form, value: Number(form.value) || 0 });
    setForm({ ...empty, stage: firstStage });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="bg-zinc-950 border border-zinc-800 text-zinc-100 max-w-lg"
        data-testid="new-deal-dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">New deal</DialogTitle>
          <DialogDescription className="text-zinc-500">
            Add a deal to your pipeline. You can edit any field inline
            afterwards.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 pt-1">
          <div className="col-span-2 space-y-1.5">
            <Label className="text-xs text-zinc-400">Deal title</Label>
            <Input
              value={form.title}
              onChange={(e) => setField("title", e.target.value)}
              placeholder="Acme Robotics"
              data-testid="new-deal-title"
              className="bg-zinc-900 border-zinc-800 focus-visible:ring-violet-500/30"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-zinc-400">Company</Label>
            <Input
              value={form.company}
              onChange={(e) => setField("company", e.target.value)}
              placeholder="Industry / segment"
              data-testid="new-deal-company"
              className="bg-zinc-900 border-zinc-800"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-zinc-400">Contact</Label>
            <Input
              value={form.contact}
              onChange={(e) => setField("contact", e.target.value)}
              placeholder="Primary contact"
              data-testid="new-deal-contact"
              className="bg-zinc-900 border-zinc-800"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-zinc-400">Value</Label>
            <Input
              type="number"
              value={form.value}
              onChange={(e) => setField("value", e.target.value)}
              placeholder="25000"
              data-testid="new-deal-value"
              className="bg-zinc-900 border-zinc-800"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-zinc-400">Stage</Label>
            <Select
              value={form.stage}
              onValueChange={(v) => setField("stage", v)}
            >
              <SelectTrigger
                data-testid="new-deal-stage"
                className="bg-zinc-900 border-zinc-800"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                {stages.map((s) => (
                  <SelectItem key={s.id} value={s.name}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-zinc-400">Owner</Label>
            <Select
              value={form.owner}
              onValueChange={(v) => {
                const o = OWNERS.find((x) => x.name === v);
                setForm((f) => ({
                  ...f,
                  owner: v,
                  owner_initials: o?.initials || v.charAt(0),
                  owner_color: o?.color || "teal",
                }));
              }}
            >
              <SelectTrigger
                data-testid="new-deal-owner"
                className="bg-zinc-900 border-zinc-800"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                {OWNERS.map((o) => (
                  <SelectItem key={o.name} value={o.name}>
                    {o.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-zinc-400">Source</Label>
            <Select
              value={form.source}
              onValueChange={(v) => setField("source", v)}
            >
              <SelectTrigger
                data-testid="new-deal-source"
                className="bg-zinc-900 border-zinc-800"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                {SOURCE_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-2 space-y-1.5">
            <Label className="text-xs text-zinc-400">Next step</Label>
            <Input
              value={form.next_step}
              onChange={(e) => setField("next_step", e.target.value)}
              placeholder="e.g. Follow-up email"
              data-testid="new-deal-next-step"
              className="bg-zinc-900 border-zinc-800"
            />
          </div>
          <div className="col-span-2 space-y-1.5">
            <Label className="text-xs text-zinc-400">
              Signal / recent update
            </Label>
            <Input
              value={form.signal}
              onChange={(e) => setField("signal", e.target.value)}
              placeholder="e.g. Visited pricing page 2x"
              data-testid="new-deal-signal"
              className="bg-zinc-900 border-zinc-800"
            />
          </div>
          <div className="col-span-2 space-y-1.5">
            <Label className="text-xs text-zinc-400">Quick note</Label>
            <Textarea
              rows={2}
              value={form.quick_note}
              onChange={(e) => setField("quick_note", e.target.value)}
              placeholder="Short context for teammates"
              data-testid="new-deal-note"
              className="bg-zinc-900 border-zinc-800 resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-zinc-400 hover:text-zinc-100"
            data-testid="new-deal-cancel"
          >
            Cancel
          </Button>
          <Button
            onClick={submit}
            disabled={!form.title.trim()}
            data-testid="new-deal-submit"
            className="bg-violet-600 hover:bg-violet-500 text-white"
          >
            Create deal
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
