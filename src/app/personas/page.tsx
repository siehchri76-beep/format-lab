"use client";

import { useEffect, useState } from "react";
import { Persona } from "@/lib/types";

const EMPTY = {
  name: "",
  alter: "",
  rolle: "",
  kurzprofil: "",
  mediennutzung: "",
  sehmotive: "",
  reizthemen: "",
};

export default function PersonasPage() {
  const [personas, setPersonas] = useState<Persona[] | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<typeof EMPTY>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setPersonas(await fetch("/api/personas").then((r) => r.json()));
  }
  useEffect(() => {
    load();
  }, []);

  function set(key: keyof typeof EMPTY) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function startEdit(p: Persona) {
    setEditId(p.id);
    setForm({
      name: p.name,
      alter: String(p.alter),
      rolle: p.rolle,
      kurzprofil: p.kurzprofil,
      mediennutzung: p.mediennutzung,
      sehmotive: p.sehmotive,
      reizthemen: p.reizthemen,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const payload = { ...form, alter: Number(form.alter) || 35 };
    const res = editId
      ? await fetch("/api/personas", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editId, ...payload }),
        })
      : await fetch("/api/personas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
    setSaving(false);
    if (!res.ok) {
      setError((await res.json()).error || "Fehler beim Speichern");
      return;
    }
    setForm(EMPTY);
    setEditId(null);
    setShowForm(false);
    load();
  }

  async function toggleAktiv(p: Persona) {
    await fetch("/api/personas", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: p.id, aktiv: !p.aktiv }),
    });
    load();
  }

  return (
    <>
      <h1 className="hl">
        Persona-<span className="rot">Bibliothek</span>.
      </h1>
      <p className="sub">
        Heuristische Archetypen deutscher Mediennutzung – bewusst zugespitzt, damit sie im Sparring
        Reibung erzeugen. Sie basieren auf öffentlich dokumentierten Nutzungsmustern, <strong style={{ color: "var(--ink2)" }}>nicht auf
        empirischen Datensätzen</strong>. Alle Personas sind editierbar; eigene Personas (z. B. für
        Spezial-Zielgruppen eines Formats) lassen sich anlegen.
      </p>

      <div style={{ marginBottom: 18 }}>
        <button
          className="btn primary"
          onClick={() => {
            setShowForm((s) => !s);
            setEditId(null);
            setForm(EMPTY);
          }}
        >
          {showForm && !editId ? "Formular schließen" : "+ Eigene Persona anlegen"}
        </button>
      </div>

      {showForm && (
        <form className="card" onSubmit={submit}>
          <h3 style={{ marginBottom: 12 }}>{editId ? "Persona bearbeiten" : "Neue Persona"}</h3>
          <div className="form-grid">
            <label className="field">
              Name *
              <input type="text" value={form.name} onChange={set("name")} required />
            </label>
            <label className="field">
              Alter
              <input type="number" value={form.alter} onChange={set("alter")} min={14} max={99} />
            </label>
            <label className="field full">
              Rolle / Lebenssituation
              <input type="text" value={form.rolle} onChange={set("rolle")} placeholder="z. B. Studentin, Großstadt" />
            </label>
            <label className="field full">
              Kurzprofil *
              <textarea value={form.kurzprofil} onChange={set("kurzprofil")} required />
            </label>
            <label className="field full">
              Mediennutzung <span className="opt">(Plattformen, Gewohnheiten, Tageszeiten)</span>
              <textarea value={form.mediennutzung} onChange={set("mediennutzung")} />
            </label>
            <label className="field full">
              Sehmotive <span className="opt">(Was zieht diese Person in ein Format?)</span>
              <textarea value={form.sehmotive} onChange={set("sehmotive")} />
            </label>
            <label className="field full">
              Reizthemen <span className="opt">(Was stößt sie ab, wo schaltet sie ab?)</span>
              <textarea value={form.reizthemen} onChange={set("reizthemen")} />
            </label>
          </div>
          {error && <p style={{ color: "var(--rot)", marginTop: 10, fontSize: 13.5 }}>{error}</p>}
          <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
            <button className="btn primary" disabled={saving} type="submit">
              {saving ? "Speichert …" : editId ? "Änderungen speichern" : "Persona anlegen"}
            </button>
            {editId && (
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setEditId(null);
                  setShowForm(false);
                  setForm(EMPTY);
                }}
              >
                Abbrechen
              </button>
            )}
          </div>
        </form>
      )}

      {personas === null ? (
        <p className="sub">Lade …</p>
      ) : (
        <div className="grid2">
          {personas.map((p) => (
            <div key={p.id} className="card" style={{ opacity: p.aktiv ? 1 : 0.5 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "flex-start" }}>
                <h3>
                  {p.name}, {p.alter}
                </h3>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                  {p.custom && <span className="chip rot">Eigene</span>}
                  {!p.aktiv && <span className="chip">Inaktiv</span>}
                </div>
              </div>
              <p className="meta" style={{ marginBottom: 8 }}>{p.rolle}</p>
              <p style={{ fontSize: 13, color: "var(--ink2)", marginBottom: 6 }}>{p.kurzprofil}</p>
              <p style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 4 }}>
                <strong>Nutzung:</strong> {p.mediennutzung}
              </p>
              <p style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 12 }}>
                <strong>Reizthemen:</strong> {p.reizthemen}
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn small" onClick={() => startEdit(p)}>Bearbeiten</button>
                <button className="btn small" onClick={() => toggleAktiv(p)}>
                  {p.aktiv ? "Deaktivieren" : "Aktivieren"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
