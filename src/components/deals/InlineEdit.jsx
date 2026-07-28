import { useEffect, useState } from "react";
export default function InlineEdit({
  value,
  onSave,
  placeholder = "—",
  className = "",
  inputClassName = "",
  testid,
  prefix = "",
  numeric = false,
  align = "left",
  multiline = false,
  formatDisplay,
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value ?? "");

  useEffect(() => {
    if (!editing) setDraft(value ?? "");
  }, [value, editing]);

  const start = (e) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault?.();
    }
    setDraft(value ?? "");
    setEditing(true);
  };

  const commit = () => {
    let next = draft;
    if (numeric) {
      const parsed = parseFloat(String(draft).replace(/[^0-9.\-]/g, ""));
      next = isNaN(parsed) ? 0 : parsed;
    } else if (typeof next === "string") {
      next = next.trim();
    }
    setEditing(false);
    if (next !== value) onSave(next);
  };

  const cancel = () => {
    setDraft(value ?? "");
    setEditing(false);
  };

  const isEmpty = value === "" || value === null || value === undefined;
  let displayText;
  if (isEmpty) {
    displayText = placeholder;
  } else if (formatDisplay) {
    displayText = formatDisplay(value);
  } else if (numeric) {
    displayText = `${prefix}${Number(value || 0).toLocaleString()}`;
  } else {
    displayText = value;
  }

  if (editing) {
    const Comp = multiline ? "textarea" : "input";
    return (
      <Comp
        autoFocus
        data-testid={testid ? `${testid}-input` : undefined}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !multiline) {
            e.preventDefault();
            commit();
          } else if (e.key === "Escape") {
            e.preventDefault();
            cancel();
          }
        }}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        className={`om-inline-input ${align === "right" ? "text-right" : ""} ${inputClassName}`}
        rows={multiline ? 2 : undefined}
      />
    );
  }

  return (
    <span
      tabIndex={0}
      data-testid={testid}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={start}
      onKeyDown={(e) => {
        if (e.key === "Enter") start(e);
      }}
      className={`cursor-text rounded px-1 -mx-1 hover:bg-zinc-800/60 focus:bg-zinc-800/60 outline-none transition-colors truncate inline-block ${isEmpty ? "text-zinc-600" : ""} ${className}`}
    >
      {displayText}
    </span>
  );
}
