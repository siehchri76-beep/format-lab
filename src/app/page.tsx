"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Project } from "@/lib/types";

type ProjectRow = Project & { runCount: number };

const EMPTY_FORM = {
  titel: "",
  genre: "",
  logline: "",
  beschreibung: "",
  zielgruppe: "",
  plattform: "",
  usp: "",
  referenzformate: "",
};

export default function Dashboard() {
  const [projects, setProjects] = useState<ProjectRow[] | null>(null);
  const [demo, setDemo] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    const [p, s] = await Promise.all([
      fetch("/api/projects").then((r) => r.json()),
      fetch("/api/status").then((r) => r.json()),
    ]);
    setProjects(p);
    setDemo(s.demo);
  }
  useEffect(() => {
    load();
  }, []);

  function set(key: keyof typeof EMPTY_FORM) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (!res.ok) {
      setError((await res.json()).error || "Fehler beim Speichern");
      return;
    }
    setForm(EMPTY_FORM);
    setShowForm(false);
    load();
  }

  return (
    <>
      <h1 className="hl">
        Formate <span className="rot">testen</span>.
      </h1>
      <p className="sub">
        Formatideen im Sparring mit KI-Personas und simulierten Peer-Groups – für alle Gesellschaften
        der SHPG, die an neuen Formaten arbeiten. Ehrliche Reibung vor dem ersten Forschungs-Euro.
      </p>

      {demo && (
        <div className="banner">
          <strong>Demo-Modus:</strong> Es ist kein API-Key hinterlegt. Tests erzeugen strukturierte
          Beispiel-Ergebnisse, damit App und Report-Format prüfbar sind. Für echte Simulationen{" "}
          <code>ANTHROPIC_API_KEY</code> in <code>.env.local</code> eintragen und den Server neu starten.
        </div>
      )}

      <div style={{ marginBottom: 18 }}>
        <button className="btn primary" onClick={() => setShowForm((s) => !s)}>
          {showForm ? "Formular schließen" : "+ Neues Format anlegen"}
        </button>
      </div>

      {showForm && (
        <form className="card" onSubmit={submit}>
          <div className="form-grid">
            <label className="field">
              Arbeitstitel *
              <input type="text" value={form.titel} onChange={set("titel")} required />
            </label>
            <label className="field">
              Genre / Formatart
              <input type="text" value={form.genre} onChange={set("genre")} placeholder="z. B. Doku-Soap, Krimiserie, Quiz" />
            </label>
            <label className="field full">
              Logline * <span className="opt">(1–2 Sätze: Worum geht es, was ist der Kern?)</span>
              <textarea value={form.logline} onChange={set("logline")} required />
            </label>
            <label className="field full">
              Beschreibung <span className="opt">(optional: Aufbau, Ton, Episodenstruktur)</span>
              <textarea value={form.beschreibung} onChange={set("beschreibung")} />
            </label>
            <label className="field">
              Angestrebte Zielgruppe
              <input type="text" value={form.zielgruppe} onChange={set("zielgruppe")} placeholder="z. B. 30–49, streaming-affin" />
            </label>
            <label className="field">
              Plattform / Sender
              <input type="text" value={form.plattform} onChange={set("plattform")} placeholder="z. B. ZDF 20:15, RTL+, YouTube" />
            </label>
            <label className="field">
              USP <span className="opt">(Was macht es anders?)</span>
              <input type="text" value={form.usp} onChange={set("usp")} />
            </label>
            <label className="field">
              Referenzformate <span className="opt">(womit wird es verglichen werden?)</span>
              <input type="text" value={form.referenzformate} onChange={set("referenzformate")} />
            </label>
          </div>
          {error && <p style={{ color: "var(--rot)", marginTop: 10, fontSize: 13.5 }}>{error}</p>}
          <div style={{ marginTop: 16 }}>
            <button className="btn primary" disabled={saving} type="submit">
              {saving ? "Speichert …" : "Format anlegen"}
            </button>
          </div>
        </form>
      )}

      <h2 className="section">
        Deine <span className="rot">Formate</span>.
      </h2>
      {projects === null ? (
        <p className="sub">Lade …</p>
      ) : projects.length === 0 ? (
        <div className="card">
          <p style={{ color: "var(--muted)", fontSize: 14 }}>
            Noch keine Formate angelegt. Starte mit „Neues Format anlegen“ – du brauchst nur Titel und
            Logline, alles Weitere schärft die Simulation.
          </p>
        </div>
      ) : (
        <div className="grid2">
          {projects.map((p) => (
            <Link key={p.id} href={`/projects/${p.id}`}>
              <div className="card clickable" style={{ height: "100%" }}>
                <h3>{p.titel}</h3>
                <p style={{ fontSize: 13.5, color: "var(--ink2)", margin: "6px 0 10px" }}>{p.logline}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                  {p.genre && <span className="chip">{p.genre}</span>}
                  <span className="meta">
                    {p.runCount} Test{p.runCount === 1 ? "" : "s"} ·{" "}
                    {new Date(p.createdAt).toLocaleDateString("de-DE")}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
