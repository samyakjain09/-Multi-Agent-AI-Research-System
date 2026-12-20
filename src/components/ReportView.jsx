import { Bookmark, Check, Copy, Download, Plus, ExternalLink } from "lucide-react";

function textToParagraphs(text) {
  return text.split(/\n\n+/).filter(Boolean);
}

export default function ReportView({ job, onNewResearch }) {
  const report = job?.result?.report || "";
  const savedKey = `research-report-${job?.id}`;

  async function copyReport() {
    await navigator.clipboard.writeText(report);
  }

  function downloadReport() {
    const blob = new Blob([`# ${job.topic}\n\n${report}`], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${job.topic.slice(0, 45).replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "research-report"}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function saveReport() {
    localStorage.setItem(savedKey, JSON.stringify({ topic: job.topic, report, savedAt: new Date().toISOString() }));
  }

  const urls = [...new Set(report.match(/https?:\/\/[^\s)]+/g) || [])];

  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_50px_-32px_rgba(15,23,42,0.25)]">
      <header className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-500">Research report</p>
          <h2 className="mt-1 truncate text-lg font-semibold text-slate-900">{job.topic}</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={copyReport} title="Copy report" className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"><Copy size={16} /></button>
          <button onClick={downloadReport} title="Download report" className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"><Download size={16} /></button>
          <button onClick={saveReport} title="Save report" className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"><Bookmark size={16} /></button>
          <button onClick={onNewResearch} className="flex h-9 items-center gap-1.5 rounded-lg bg-slate-950 px-3 text-xs font-medium text-white transition hover:bg-slate-800"><Plus size={15} /> New</button>
        </div>
      </header>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_220px]">
        <article className="report-content px-5 py-6 sm:px-8">
          {textToParagraphs(report).map((paragraph, index) => {
            const heading = paragraph.match(/^([A-Za-z][A-Za-z &]{2,35}):?\s*$/);
            if (heading) return <h2 key={index}>{heading[1]}</h2>;
            return <p key={index} className="whitespace-pre-wrap text-[14px] text-slate-600">{paragraph}</p>;
          })}
        </article>
        <aside className="border-t border-slate-100 bg-slate-50/60 p-5 lg:border-l lg:border-t-0">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Sources</p>
          <div className="mt-3 space-y-2">
            {urls.length ? urls.slice(0, 8).map((url) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" className="flex items-start gap-2 rounded-lg bg-white p-2 text-[11px] leading-4 text-slate-500 ring-1 ring-slate-200 transition hover:text-indigo-600">
                <ExternalLink size={13} className="mt-0.5 shrink-0" /><span className="break-all">{url}</span>
              </a>
            )) : <p className="text-xs leading-5 text-slate-400">Sources are included in the report where available.</p>}
          </div>
          <div className="mt-5 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700"><Check size={14} /> Critique complete</div>
        </aside>
      </div>
    </section>
  );
}
