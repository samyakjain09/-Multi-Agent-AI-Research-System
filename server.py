import threading
import uuid
from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from pipeline import run_research_pipeline


app = FastAPI(title="Research AI API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

jobs = {}
jobs_lock = threading.Lock()


class ResearchRequest(BaseModel):
    topic: str


def initial_agents():
    return [
        {"id": "planner", "status": "pending", "activity": "Waiting to plan the research."},
        {"id": "research", "status": "pending", "activity": "Waiting for sources."},
        {"id": "analysis", "status": "pending", "activity": "Waiting for source analysis."},
        {"id": "writer", "status": "pending", "activity": "Waiting to draft the report."},
    ]


def get_job(research_id):
    with jobs_lock:
        job = jobs.get(research_id)
        if not job:
            raise HTTPException(status_code=404, detail="Research job not found")
        return dict(job)


@app.post("/api/research", status_code=202)
def start_research(request: ResearchRequest):
    topic = request.topic.strip()
    if not topic:
        raise HTTPException(status_code=422, detail="Topic is required")

    research_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc).isoformat()
    with jobs_lock:
        jobs[research_id] = {
            "id": research_id,
            "topic": topic,
            "status": "running",
            "created_at": now,
            "agents": initial_agents(),
            "result": None,
            "error": None,
        }

    def progress(agent_id, status, message=None):
        with jobs_lock:
            job = jobs.get(research_id)
            if not job:
                return
            for agent in job["agents"]:
                if agent["id"] == agent_id:
                    agent["status"] = status
                    if message:
                        agent["activity"] = message
                    break

    def execute():
        try:
            result = run_research_pipeline(topic, progress_callback=progress)
            with jobs_lock:
                jobs[research_id]["status"] = "completed"
                jobs[research_id]["result"] = result
        except Exception as exc:
            with jobs_lock:
                jobs[research_id]["status"] = "failed"
                jobs[research_id]["error"] = str(exc)
                for agent in jobs[research_id]["agents"]:
                    if agent["status"] == "running":
                        agent["status"] = "failed"

    threading.Thread(target=execute, daemon=True).start()
    return {"id": research_id, "status": "running"}


@app.get("/api/research/{research_id}")
def research_status(research_id: str):
    return get_job(research_id)


@app.get("/api/health")
def health():
    return {"status": "ok"}
