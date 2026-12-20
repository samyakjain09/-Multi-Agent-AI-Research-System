import {
  Bookmark,
  ChevronLeft,
  Clock3,
  LayoutDashboard,
  Plus,
  Settings,
  Sparkles,
  X,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Research History", icon: Clock3 },
  { label: "Saved Reports", icon: Bookmark },
  { label: "Settings", icon: Settings },
];

export default function Sidebar({ open, onClose, recent, onNewResearch, onSelectRecent }) {
  return (
    <>
      {open && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-slate-950/20 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-slate-200/80 bg-white transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center gap-3 px-5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Sparkles size={18} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold text-slate-900">Research AI</p>
            <p className="text-[11px] text-slate-400">Intelligence workspace</p>
          </div>
          <button className="ml-auto rounded-md p-1 text-slate-400 lg:hidden" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="px-3">
          <button onClick={onNewResearch} className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-3 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800">
            <Plus size={16} /> New Research
          </button>
        </div>

        <nav className="mt-5 space-y-1 px-3">
          {navigation.map(({ label, icon: Icon }, index) => (
            <button key={label} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${index === 0 ? "bg-indigo-50 font-medium text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}>
              <Icon size={17} /> {label}
            </button>
          ))}
        </nav>

        <div className="mt-6 min-h-0 flex-1 px-3">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">Recent</p>
          <div className="scrollbar-hidden max-h-[280px] space-y-1 overflow-y-auto">
            {recent.map((item) => (
              <button key={item.id} onClick={() => onSelectRecent(item)} className="w-full rounded-lg px-3 py-2 text-left transition hover:bg-slate-50">
                <p className="truncate text-[13px] font-medium text-slate-700">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{item.time}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="m-3 flex items-center gap-3 border-t border-slate-100 pt-4">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">SJ</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-800">Samyak Jain</p>
            <p className="text-xs text-slate-400">Personal workspace</p>
          </div>
          <ChevronLeft size={16} className="text-slate-300" />
        </div>
      </aside>
    </>
  );
}
