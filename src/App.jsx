import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "./components/Sidebar";
import ResearchInput from "./components/ResearchInput";
import AgentProgress from "./components/AgentProgress";
import ReportView from "./components/ReportView";
import { getResearchStatus, startResearch } from "./services/api";

const initialAgents = [
  { id: "planner", status: "pending", activity: "Waiting to plan the research." },
  { id: "research", status: "pending", activity: "Waiting for sources." },
  { id: "analysis", status: "pending", activity: "Waiting for source analysis." },
  { id: "writer", status: "pending", activity: "Waiting to draft the report." },
];

const recent = [
  { id: "r1", title: "The economics of fusion energy", time: "Today, 9:42 AM" },
  { id: "r2", title: "Open-source LLM benchmarks", time: "Yesterday" },
  { id: "r3", title: "Battery recycling technologies", time: "Dec 18" },
];

export default function App() {
  const [topic, setTopic] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [agents, setAgents] = useState(initialAgents);
  const [job, setJob] = useState(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const pollRef = useRef(null);

  useEffect(() => () => clearInterval(pollRef.current), []);

  async function submit(event) {
    event?.preventDefault();
    if (!topic.trim() || running) return;
    setError("");
    setJob(null);
    setAgents(initialAgents);
    setRunning(true);
    try {
      const started = await startResearch(topic.trim());
      setJob({ id: started.id, topic: topic.trim(), status: "running", agents: initialAgents });
      pollRef.current = setInterval(async () => {
        try {
          const status = await getResearchStatus(started.id);
          setAgents(status.agents);
          setJob(status);
          if (status.status === "completed" || status.status === "failed") {
            clearInterval(pollRef.current);
            setRunning(false);
            if (status.status === "failed") setError(status.error || "Research failed.");
          }
        } catch (pollError) {
          clearInterval(pollRef.current);
          setRunning(false);
          setError(pollError.message);
        }
      }, 1000);
    } catch (startError) {
      setRunning(false);
      setError(startError.message || "Unable to start research.");
    }
  }

  function newResearch() {
    clearInterval(pollRef.current);
    setRunning(false);
    setTopic("");
    setJob(null);
    setAgents(initialAgents);
    setError("");
  }

  return (
    <div className="flex min-h-screen bg-slate-50/70">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        recent={recent}
        onNewResearch={newResearch}
        onSelectRecent={(item) => { setTopic(item.title); setSidebarOpen(false); }}
      />
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-16 items-center border-b border-slate-200/70 bg-slate-50/85 px-4 backdrop-blur md:px-8 lg:hidden">
          <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 text-slate-600"><Menu size={20} /></button>
          <p className="ml-2 text-sm font-semibold">Research AI</p>
        </header>

        <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-8 lg:pt-14">
          <div className="max-w-3xl">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950 md:text-[32px]">AI Research Workspace</h1>
            <p className="mt-2 text-sm leading-6 text-slate-500 md:text-[15px]">Explore complex topics with the power of multiple AI agents.</p>
          </div>

          <div className="mt-7">
            <ResearchInput topic={topic} setTopic={setTopic} onSubmit={submit} running={running} />
          </div>

          {error && <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

          {(running || job?.status === "completed" || job?.status === "failed") && <AgentProgress agents={agents} />}

          {job?.status === "completed" && <ReportView job={job} onNewResearch={newResearch} />}
        </div>
      </main>
    </div>
  );
}
