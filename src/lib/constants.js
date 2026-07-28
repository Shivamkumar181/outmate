export const STAGE_COLORS = {
  violet: {
    dot: "bg-violet-400",
    pill: "bg-violet-950/60 text-violet-300 ring-violet-900/60",
    bar: "bg-violet-500",
  },
  sky: {
    dot: "bg-sky-400",
    pill: "bg-sky-950/60 text-sky-300 ring-sky-900/60",
    bar: "bg-sky-500",
  },
  emerald: {
    dot: "bg-emerald-400",
    pill: "bg-emerald-950/60 text-emerald-300 ring-emerald-900/60",
    bar: "bg-emerald-500",
  },
  amber: {
    dot: "bg-amber-400",
    pill: "bg-amber-950/60 text-amber-300 ring-amber-900/60",
    bar: "bg-amber-500",
  },
  orange: {
    dot: "bg-orange-400",
    pill: "bg-orange-950/60 text-orange-300 ring-orange-900/60",
    bar: "bg-orange-500",
  },
  fuchsia: {
    dot: "bg-fuchsia-400",
    pill: "bg-fuchsia-950/60 text-fuchsia-300 ring-fuchsia-900/60",
    bar: "bg-fuchsia-500",
  },
  teal: {
    dot: "bg-teal-400",
    pill: "bg-teal-950/60 text-teal-300 ring-teal-900/60",
    bar: "bg-teal-500",
  },
  cyan: {
    dot: "bg-cyan-400",
    pill: "bg-cyan-950/60 text-cyan-300 ring-cyan-900/60",
    bar: "bg-cyan-500",
  },
  indigo: {
    dot: "bg-indigo-400",
    pill: "bg-indigo-950/60 text-indigo-300 ring-indigo-900/60",
    bar: "bg-indigo-500",
  },
  rose: {
    dot: "bg-rose-400",
    pill: "bg-rose-950/60 text-rose-300 ring-rose-900/60",
    bar: "bg-rose-500",
  },
  green: {
    dot: "bg-green-400",
    pill: "bg-green-950/60 text-green-300 ring-green-900/60",
    bar: "bg-green-500",
  },
  zinc: {
    dot: "bg-zinc-500",
    pill: "bg-zinc-800 text-zinc-300 ring-zinc-700",
    bar: "bg-zinc-600",
  },
};

export const STAGE_COLOR_OPTIONS = Object.keys(STAGE_COLORS);

export const SOURCE_STYLES = {
  "Cold Email":
    "bg-rose-950/60 text-rose-300 ring-1 ring-inset ring-rose-900/60",
  LinkedIn: "bg-blue-950/60 text-blue-300 ring-1 ring-inset ring-blue-900/60",
  "Website Visitor":
    "bg-emerald-950/60 text-emerald-300 ring-1 ring-inset ring-emerald-900/60",
  Outbound:
    "bg-amber-950/60 text-amber-300 ring-1 ring-inset ring-amber-900/60",
  Referral:
    "bg-fuchsia-950/60 text-fuchsia-300 ring-1 ring-inset ring-fuchsia-900/60",
};

export const SOURCE_OPTIONS = Object.keys(SOURCE_STYLES);

export const AVATAR_COLORS = {
  teal: "bg-teal-500 text-teal-950",
  green: "bg-emerald-500 text-emerald-950",
  blue: "bg-sky-500 text-sky-950",
  cyan: "bg-cyan-500 text-cyan-950",
  amber: "bg-amber-500 text-amber-950",
  rose: "bg-rose-500 text-rose-950",
};

export const OWNERS = [
  { name: "Maya Chen", initials: "MC", color: "teal" },
  { name: "Gautam Singh", initials: "GS", color: "green" },
  { name: "Ravi Patel", initials: "RP", color: "amber" },
];

export const PRIORITY_OPTIONS = ["Low", "Medium", "High"];
export const PRIORITY_STYLES = {
  Low: "bg-zinc-900 text-zinc-300 ring-zinc-800",
  Medium: "bg-amber-950/60 text-amber-300 ring-amber-900/60",
  High: "bg-rose-950/60 text-rose-300 ring-rose-900/60",
};

export const FILTER_LABELS = [
  "Owner",
  "Intent",
  "Stage",
  "Industry",
  "Company Size",
  "Revenue",
  "Tech Stack",
  "Buying Signals",
  "Last Activity",
  "Meeting",
  "Next Action",
  "Tags",
];

export const CURRENCIES = {
  USD: { symbol: "$", label: "USD — US Dollar" },
  EUR: { symbol: "€", label: "EUR — Euro" },
  GBP: { symbol: "£", label: "GBP — British Pound" },
  INR: { symbol: "₹", label: "INR — Indian Rupee" },
};

export const DEFAULT_SETTINGS = {
  currency: "USD",
  currency_format: "full",
  date_format: "MDY",
  date_style: "relative",
  card_fields: {
    company: true,
    contact: true,
    owner: true,
    source: true,
    signal: true,
    dates: true,
    emails: true,
    tasks: true,
    age: true,
  },
  signal_display: "text_label",
  notes_label: "Notes",
  default_card_size: "expanded",
  forecast_window: "quarter",
  forecast_metrics: {
    total_value: true,
    deal_count: true,
    value_by_stage: true,
    expected_value: true,
    avg_age: true,
  },
};

export function currencySymbol(code) {
  return CURRENCIES[code]?.symbol || "$";
}

export function formatMoney(value, settings) {
  const n = Number(value) || 0;
  const sym = currencySymbol(settings?.currency || "USD");
  if ((settings?.currency_format || "compact") === "full") {
    return `${sym}${n.toLocaleString()}`;
  }
  // compact
  if (Math.abs(n) >= 1_000_000) {
    const v = n / 1_000_000;
    return `${sym}${v.toFixed(v % 1 === 0 ? 0 : 1)}M`;
  }
  if (Math.abs(n) >= 1000) {
    const v = n / 1000;
    return `${sym}${v.toFixed(v % 1 === 0 ? 0 : 1)}k`.replace(".0k", "k");
  }
  return `${sym}${n.toLocaleString()}`;
}

export function formatFullMoney(value, settings) {
  const n = Number(value) || 0;
  const sym = currencySymbol(settings?.currency || "USD");
  return `${sym}${n.toLocaleString()}`;
}

export function formatDate(iso, settings) {
  if (!iso) return "—";
  const d = new Date(iso);
  if ((settings?.date_style || "relative") === "relative") {
    return relativeFromDate(d);
  }
  return absoluteDate(d, settings);
}

export function absoluteDate(d, settings) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mmm = d.toLocaleString("en-US", { month: "short" });
  const yyyy = d.getFullYear();
  if ((settings?.date_format || "MDY") === "DMY") {
    return `${dd} ${mmm} ${yyyy}`;
  }
  return `${mmm} ${dd}, ${yyyy}`;
}

export function relativeFromDate(d) {
  const days = Math.max(
    0,
    Math.floor((Date.now() - d.getTime()) / (1000 * 60 * 60 * 24)),
  );
  if (days === 0) return "today";
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

export function ageDays(iso) {
  if (!iso) return 0;
  return Math.max(
    0,
    Math.floor((Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24)),
  );
}

export function ageLabel(iso) {
  const days = ageDays(iso);
  if (days === 0) return "today";
  if (days < 30) return `${days}d`;
  return `${Math.floor(days / 30)}mo`;
}

export function isInForecastWindow(expectedClose, windowKey) {
  if (!expectedClose) return false;
  const target = new Date(expectedClose);
  if (isNaN(target.getTime())) return false;
  const now = new Date();
  if (windowKey === "last_90") {
    const diff = (target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 90 && diff >= -90;
  }
  if (windowKey === "month") {
    return (
      target.getFullYear() === now.getFullYear() &&
      target.getMonth() === now.getMonth()
    );
  }
  const currentQuarter = Math.floor(now.getMonth() / 3);
  const targetQuarter = Math.floor(target.getMonth() / 3);
  return (
    target.getFullYear() === now.getFullYear() &&
    targetQuarter === currentQuarter
  );
}

export const WINDOW_LABELS = {
  month: "this month",
  quarter: "this quarter",
  last_90: "next / last 90 days",
};
