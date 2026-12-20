import { ArrowUpRight, Search } from "lucide-react";

export default function ResearchInput({ topic, setTopic, onSubmit, running }) {
  const suggestions = [
    "Impact of small modular reactors",
    "Future of spatial computing",
    "AI adoption in healthcare",
  ];

  return (
    <div>
      <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.24)] transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-50">
        <div className="flex items-end gap-2">
          <div className="flex min-h-[66px] flex-1 items-center gap-3 px-3">
            <Search size={19} className="shrink-0 text-slate-400" />
            <textarea
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
              rows={2}
              className="w-full resize-none border-0 bg-transparent py-3 text-[15px] leading-6 text-slate-800 outline-none placeholder:text-slate-400"
              placeholder="What would you like to research today?"
            />
          </div>
          <button disabled={running || !topic.trim()} className="mb-1 mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400" aria-label="Start research">
            {running ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <ArrowUpRight size={20} />}
          </button>
        </div>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button key={suggestion} onClick={() => setTopic(suggestion)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-500 transition hover:border-indigo-200 hover:text-indigo-600">
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
