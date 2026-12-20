import { useState } from "react";
import { Check, ChevronDown, FilePenLine, FlaskConical, ListChecks, Search } from "lucide-react";

const agentMeta = {
  planner: { name: "Planner Agent", description: "Breaks the research query into focused tasks.", icon: ListChecks, accent: "bg-violet-50 text-violet-600" },
  research: { name: "Research Agent", description: "Searches for relevant, recent information.", icon: Search, accent: "bg-blue-50 text-blue-600" },
  analysis: { name: "Analysis Agent", description: "Evaluates evidence and extracts insights.", icon: FlaskConical, accent: "bg-cyan-50 text-cyan-600" },
  writer: { name: "Writer Agent", description: "Creates the final detailed report.", icon: FilePenLine, accent: "bg-indigo-50 text-indigo-600" },
};

export default function AgentProgress({ agents = [] }) {
  const [open, setOpen] = useState({});
  const completed = agents.filter((agent) => agent.status === "completed").length;
  const progress = agents.length ? Math.round((completed / agents.length) * 100) : 0;

  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">Research workflow</p>
          <p className="mt-0.5 text-xs text-slate-400">{completed} of {agents.length} agents completed</p>
        </div>
        <span className="text-xs font-medium text-indigo-600">{progress}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-indigo-500 transition-all duration-700" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {agents.map((agent) => {
          const meta = agentMeta[agent.id] || agentMeta.planner;
          const Icon = meta.icon;
          const running = agent.status === "running";
          const completedStatus = agent.status === "completed";
          return (
            <div key={agent.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <button onClick={() => setOpen((current) => ({ ...current, [agent.id]: !current[agent.id] }))} className="w-full p-4 text-left">
                <div className="flex items-start gap-3">
                  <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${meta.accent}`}><Icon size={17} /></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[13px] font-semibold text-slate-800">{meta.name}</p>
                      {completedStatus ? <Check size={16} className="text-emerald-500" /> : running ? <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-indigo-100 border-t-indigo-500" /> : null}
                    </div>
                    <p className="mt-1 text-[11px] leading-4 text-slate-400">{meta.description}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className={`rounded-full px-2 py-1 text-[10px] font-medium capitalize ${completedStatus ? "bg-emerald-50 text-emerald-600" : running ? "bg-indigo-50 text-indigo-600" : agent.status === "failed" ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500"}`}>{agent.status}</span>
                      <ChevronDown size={14} className={`text-slate-300 transition ${open[agent.id] ? "rotate-180" : ""}`} />
                    </div>
                  </div>
                </div>
              </button>
              {open[agent.id] && <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-3 text-xs leading-5 text-slate-500">{agent.activity || "No activity yet."}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
