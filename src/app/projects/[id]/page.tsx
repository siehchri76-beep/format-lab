"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Persona, Project, Run, RunMode } from "@/lib/types";

type RunRow = Omit<Run, "interviews" | "peergroups" | "synthesis">;

const MODE_LABEL: Record<RunMode, string> = {
  interview: "Einzelinterviews",
  peergroup: "Peer-Group",
};

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [runs, setRuns] = useState<RunRow[]>([]);
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [notFound, setNotFound] = useState(false);

  const [mode, setMode] = useState<RunMode>("interview");
  const [selected, setSelected] = useState<string[]>([]);
  const [durchlaeufe, setDurchlaeufe] = useState(2);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/projects/${id}`).then(async (r) => {
      if (!r.ok) {
        setNotFound(true);
        return;
      }
      const data = await r.json();
      setProject(data.project);
      setRuns(data.runs);
      setPersonas(data.personas.filter((p: Persona) => p.aktiv));
    });
  }, [id]);

  function toggle(pid: string) {
    setSelected((sel) => (sel.includes(pid) ? sel.filter((x) => x !== pid) : sel.length >= 6 ? sel : [...sel, pid]));
  }

  async function start() {
    setStarting(true);
    setError("");
    const res = await fetch("/api/runs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: id, mode, personaIds: selected, durchlaeufe }),
    });
    setStarting(false);
    if (!res.ok) {
      setError((await res.json()).error || "Test konnte nicht gestartet werden.");
      return;
    }
    const run = await res.json();
    router.push(`/runs/${run.id}`);
  }

  async function deleteProject() {
    if (!confirm(`Format „${project?.titel}“ und alle zugehörigen Tests wirklich löschen?`)) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    router.push("/");
  }

  if (notFound) return <p className="sub">Projekt nicht gefunden. <Link href="/" style={{ color: "var(--rot)" }}>Zurück</Link></p>;
  if (!project) return <p className="sub">Lade …</p>;

  return (
    <>
      <h1 className="hl">
        {project.titel}<span className="rot">.</span>
      </h1>
      <p className="sub">{project.logline}</p>

      <div className="card">
        <div className="form-grid" style={{ fontSize: 13.5 }}>
          {project.genre && <div><span className="meta">Genre</span><br />{project.genre}</div>}
          {project.zielgruppe && <div><span className="meta">Zielgruppe</span><br />{project.zielgruppe}</div>}
          {project.plattform && <div><span className="meta">Plattform</span><br />{project.plattform}</div>}
          {project.usp && <div><span className="meta">USP</span><br />{project.usp}</div>}
          {project.referenzformate && <div><span className="meta">Referenzformate</span><br />{project.referenzformate}</div>}
        </div>
        {project.beschreibung && (
          <p style={{ marginTop: 12, fontSize: 13.5, color: "var(--ink2)", whiteSpace: "pre-wrap" }}>{project.beschreibung}</p>
        )}
      </div>

      <h2 className="section">
        Neuen Test <span className="rot">starten</span>.
      </h2>

      <div className="card">
        <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
          <div className={`mode-card ${mode === "interview" ? "sel" : ""}`} onClick={() => setMode("interview")}>
            <h4>Einzelinterviews</h4>
            <p>Jede Persona reagiert unabhängig und in der Tiefe – mit Scores, Stärken und Abschaltgründen. Mehrere Durchläufe zeigen die Streuung.</p>
          </div>
          <div className={`mode-card ${mode === "peergroup" ? "sel" : ""}`} onClick={() => setMode("peergroup")}>
            <h4>Peer-Group</h4>
            <p>Simulierte Gruppendiskussion mit Moderation, erzwungenem Dissens und Schlussvotum. Zeigt Konfliktlinien und Gruppendynamik. Min. 3 Personas.</p>
          </div>
        </div>

        <label className="field" style={{ marginBottom: 8 }}>
          Personas ({selected.length}/6 ausgewählt)
        </label>
        <div className="grid2" style={{ marginBottom: 18 }}>
          {personas.map((p) => (
            <label key={p.id} className={`persona-check ${selected.includes(p.id) ? "sel" : ""}`}>
              <input
                type="checkbox"
                checked={selected.includes(p.id)}
                onChange={() => toggle(p.id)}
              />
              <span>
                <span className="pname">
                  {p.name}, {p.alter} · {p.rolle}
                </span>
                <br />
                <span className="pdesc">{p.kurzprofil}</span>
              </span>
            </label>
          ))}
        </div>

        <div style={{ display: "flex", gap: 14, alignItems: "flex-end", flexWrap: "wrap" }}>
          <label className="field" style={{ width: 300 }}>
            {mode === "interview" ? "Durchläufe pro Persona" : "Anzahl Gruppendiskussionen"}
            <select value={durchlaeufe} onChange={(e) => setDurchlaeufe(Number(e.target.value))}>
              <option value={1}>1 – schnell, keine Streuungsanalyse</option>
              <option value={2}>2 – empfohlen: zeigt Streuung</option>
              <option value={3}>3 – gründlich, dauert länger</option>
            </select>
          </label>
          <button
            className="btn primary"
            onClick={start}
            disabled={starting || selected.length === 0 || (mode === "peergroup" && selected.length < 3)}
          >
            {starting ? "Startet …" : "Test starten"}
          </button>
        </div>
        {mode === "peergroup" && selected.length > 0 && selected.length < 3 && (
          <p style={{ color: "var(--muted)", fontSize: 12.5, marginTop: 8 }}>
            Für eine Peer-Group mindestens 3 Personas auswählen.
          </p>
        )}
        {error && <p style={{ color: "var(--rot)", marginTop: 10, fontSize: 13.5 }}>{error}</p>}
      </div>

      <h2 className="section">
        Bisherige <span className="rot">Tests</span>.
      </h2>
      {runs.length === 0 ? (
        <p className="sub">Noch keine Tests für dieses Format.</p>
      ) : (
        runs.map((r) => (
          <Link key={r.id} href={`/runs/${r.id}`}>
            <div className="card clickable" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <div>
                <strong>{MODE_LABEL[r.mode]}</strong>{" "}
                <span className="meta">
                  · {r.personaIds.length} Personas · {r.durchlaeufe} Durchl. ·{" "}
                  {new Date(r.createdAt).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" })}
                </span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {r.demo && <span className="chip demo">Demo</span>}
                {r.status === "running" && <span className="chip rot">Läuft</span>}
                {r.status === "done" && <span className="chip ok">Fertig</span>}
                {r.status === "error" && <span className="chip err">Fehler</span>}
              </div>
            </div>
          </Link>
        ))
      )}

      <div style={{ marginTop: 40 }} className="no-print">
        <button className="btn small" onClick={deleteProject} style={{ color: "var(--muted)" }}>
          Format löschen
        </button>
      </div>
    </>
  );
}
