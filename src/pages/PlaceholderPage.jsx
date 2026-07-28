import { Sparkles } from "lucide-react";

export default function PlaceholderPage({ title }) {
  return (
    <div
      className="flex-1 flex flex-col"
      data-testid={`placeholder-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="h-14 border-b border-zinc-900 px-6 flex items-center">
        <h1 className="font-display text-[22px] font-semibold tracking-tight">
          {title}
        </h1>
      </div>
      <div className="flex-1 flex items-center justify-center p-10">
        <div className="max-w-md text-center">
          <div className="mx-auto w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
            <Sparkles className="w-5 h-5 text-violet-400" />
          </div>
          <h2 className="font-display text-lg font-semibold mb-1.5">
            {title} - Under Development
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed">
            This section is part of the Outmate. Head
            over to <span className="text-zinc-300">Deals</span> to explore the
            live pipeline board.
          </p>
        </div>
      </div>
    </div>
  );
}
