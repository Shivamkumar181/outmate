import { NavLink } from "react-router-dom";
import {
  Home,
  Globe,
  Send,
  Target,
  Network,
  Settings,
  Sparkles,
  KanbanSquare,
  Building2,
  Users,
  Lock,
  History as HistoryIcon,
  Workflow,
  Radar,
  Plug,
} from "lucide-react";

const NAV = [
  {
    label: null,
    items: [{ to: "/home", icon: Home, label: "Home" }],
  },
  {
    label: "WEBSITE VISITORS",
    items: [
      {
        to: "/website-visitors",
        icon: Globe,
        label: "Website Visitors",
        badge: "Live",
      },
      { to: "/outreach", icon: Send, label: "Outreach" },
      { to: "/pixel-company", icon: Target, label: "Pixel Company" },
      { to: "/my-company-ips", icon: Network, label: "My Company IPs" },
      { to: "/tracker-settings", icon: Settings, label: "Tracker settings" },
    ],
  },
  {
    label: "COPILOT",
    items: [{ to: "/copilot", icon: Sparkles, label: "Copilot", badge: "AI" }],
  },
  {
    label: "PIPELINE",
    items: [{ to: "/deals", icon: KanbanSquare, label: "Deals" }],
  },
  {
    label: "DATABASE",
    items: [
      { to: "/companies", icon: Building2, label: "Companies" },
      { to: "/people", icon: Users, label: "People" },
      { to: "/vault", icon: Lock, label: "Vault" },
      { to: "/history", icon: HistoryIcon, label: "History" },
    ],
  },
  {
    label: "EXECUTION",
    items: [
      { to: "/workflows", icon: Workflow, label: "Workflows", badge: "Beta" },
      { to: "/radar", icon: Radar, label: "Radar", badge: "Beta" },
    ],
  },
  {
    label: "SYSTEM",
    items: [{ to: "/integrations", icon: Plug, label: "Integrations" }],
  },
];

const BADGE_STYLES = {
  Live: "bg-emerald-950/70 text-emerald-300 ring-1 ring-inset ring-emerald-900",
  AI: "bg-violet-950/70 text-violet-300 ring-1 ring-inset ring-violet-900",
  Beta: "bg-amber-950/70 text-amber-300 ring-1 ring-inset ring-amber-900",
};

export default function Sidebar() {
  return (
    <aside
      className="w-[248px] shrink-0 border-r border-zinc-900 bg-[#09090b] flex flex-col h-screen sticky top-0"
      data-testid="sidebar"
    >
      {/* Brand */}
      <div className="h-14 px-5 flex items-center gap-2 border-b border-zinc-900">
        <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
          <span className="text-[10px] font-bold text-white">O</span>
        </div>
        <div className="font-display font-semibold tracking-tight">Outmate</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto om-scroll px-3 py-4 space-y-5">
        {NAV.map((group, gi) => (
          <div key={gi}>
            {group.label && (
              <div className="px-2 mb-2 text-[10px] font-semibold tracking-[0.14em] text-zinc-500">
                {group.label}
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                      className={({ isActive }) =>
                        [
                          "group flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[13px] transition-colors",
                          isActive
                            ? "bg-zinc-900 text-zinc-100 ring-1 ring-inset ring-zinc-800"
                            : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60",
                        ].join(" ")
                      }
                    >
                      <Icon className="w-4 h-4 opacity-80" strokeWidth={1.75} />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <span
                          className={`text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded ${BADGE_STYLES[item.badge] || ""}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer / workspace */}
      <div className="border-t border-zinc-900 p-3 flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-md bg-gradient-to-br from-fuchsia-500 to-rose-500 flex items-center justify-center text-[11px] font-semibold text-white">
          R
        </div>
        <div className="min-w-0">
          <div className="text-xs font-medium truncate">Ravi Patel</div>
          <div className="text-[10px] text-zinc-500 truncate">
            Outmate • Founders
          </div>
        </div>
      </div>
    </aside>
  );
}
