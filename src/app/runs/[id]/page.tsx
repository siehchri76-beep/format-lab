"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { InterviewResult, Persona, Project, Run } from "@/lib/types";

type RunData = { run: Run; project: Project; personas: Persona[] };

function mean(xs: number[]) {
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

function fmt(x: number) {
  return (Math.round(x * 10) / 10).toLocaleString("de-DE");
}

function ScoreBar({ label, values }: { label: string; values: number[] }) {
  const m = mean(values);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min;
  return (
    <div className="score-row">
      <div className="score-label">{label}</div>
      <div className="score-track">
        {spread > 0 && (
          <div className="score-range" style={{ left: `${(min / 10) * 100}%`, width: `${(spread / 10) * 100}%` }} />
        )}
        <div className="score-fill" style={{ width: `${(m / 10) * 100}%` }} />
      </div>
      <div className="score-val">
        {fmt(m)}
        <small>/10{spread > 0 ? ` · ${min}–${max}` : ""}</small>
      </div>
    </div>
  );
}

function MethodikBox({ run, personaCount }: { run: Run; personaCount: number }) {
  return (
    <div className="methodik">
      <h3>Methodik & Grenzen – bitte vor der Interpretation lesen</h3>
      <p>
        Dieser Report basiert auf <strong>KI-simulierten Personas ohne empirische Datengrundlage</strong>{" "}
        ({personaCount} heuristische Archetypen, {run.durchlaeufe}{" "}
        {run.mode === "interview" ? "Durchläufe pro Persona" : "unabhängige Gruppendiskussionen"}). Er ist
        strukturiertes Kreativ-Sparring – <strong>keine Marktforschung, keine Quotenprognose, nicht repräsentativ</strong>.
      </p>
      <ul>
        <li>Geeignet für: blinde Flecken finden, Abschaltgründe antizipieren, Zielgruppen-Perspektiven durchspielen, Argumente schärfen.</li>
        <li>Nicht geeignet für: Einschaltbereitschaft, Marktgröße, Programmentscheidungen als alleinige Grundlage, Gremienvorlagen als „Forschungsergebnis“.</li>
        <li>Konfidenz-Einstufung: <strong>hoch</strong> = konsistent über mehrere Personas/Durchläufe · <strong>mittel</strong> = mehrfach, nicht durchgängig · <strong>niedrig</strong> = Einzelnennung.</li>
        <li>KI-Personas sind tendenziell höflicher und homogener als echte Zuschauer:innen – Gegenmaßnahmen (erzwungene Abschaltgründe, Dissens-Regeln, Mehrfachläufe) sind eingebaut, heben den Effekt aber nicht vollständig auf.</li>
      </ul>
    </div>
  );
}

function buildMarkdown(data: RunData): string {
  const { run, project, personas } = data;
  const lines: string[] = [];
  const modeLabel = run.mode === "interview" ? "Einzelinterviews" : "Peer-Group";
  lines.push(`# FormatLab-Report: ${project.titel}`);
  lines.push(`\n${modeLabel} · ${personas.length} Personas · ${run.durchlaeufe} Durchläufe · ${new Date(run.createdAt).toLocaleString("de-DE")}${run.demo ? " · **DEMO-MODUS (Beispieldaten)**" : ""}`);
  lines.push(`\n> **Methodik & Grenzen:** KI-simulierte Personas ohne empirische Datengrundlage. Strukturiertes Kreativ-Sparring – keine Marktforschung, keine Quotenprognose, nicht repräsentativ. Konfidenz: hoch = konsistent über Personas/Durchläufe, mittel = mehrfach, niedrig = Einzelnennung.`);
  if (run.synthesis) {
    const s = run.synthesis;
    lines.push(`\n## Gesamteinschätzung\n\n${s.gesamteinschaetzung}`);
    lines.push(`\n## Kernbefunde\n`);
    for (const b of s.kernbefunde) lines.push(`- **[${b.konfidenz.toUpperCase()}]** ${b.befund}\n  - _${b.begruendung}_`);
    lines.push(`\n## Chancen\n\n${s.chancen.map((c) => `- ${c}`).join("\n")}`);
    lines.push(`\n## Risiken\n\n${s.risiken.map((c) => `- ${c}`).join("\n")}`);
    lines.push(`\n## Offene Fragen (braucht echte Forschung/Tests)\n\n${s.offene_fragen.map((c) => `- ${c}`).join("\n")}`);
    lines.push(`\n## Nächster Schritt\n\n${s.naechster_schritt}`);
  }
  if (run.mode === "interview" && run.interviews) {
    lines.push(`\n## Scores (Mittelwert über Durchläufe, Skala 1–10)\n`);
    lines.push(`| Persona | Erstinteresse | Dranbleib-Faktor | Weiterempfehlung |`);
    lines.push(`|---|---|---|---|`);
    for (const p of personas) {
      const rs = run.interviews.filter((r) => r.personaId === p.id);
      if (!rs.length) continue;
      lines.push(
        `| ${p.name} (${p.alter}) | ${fmt(mean(rs.map((r) => r.data.erstinteresse)))} | ${fmt(mean(rs.map((r) => r.data.dranbleibfaktor)))} | ${fmt(mean(rs.map((r) => r.data.weiterempfehlung)))} |`
      );
    }
    lines.push(`\n## Einzelinterviews\n`);
    for (const p of personas) {
      const rs = run.interviews.filter((r) => r.personaId === p.id);
      for (const r of rs) {
        lines.push(`### ${p.name}, ${p.alter} (${p.rolle}) – Durchlauf ${r.iteration}\n`);
        lines.push(`Erstinteresse ${r.data.erstinteresse}/10 · Dranbleib ${r.data.dranbleibfaktor}/10 · Weiterempfehlung ${r.data.weiterempfehlung}/10\n`);
        lines.push(`**Stärken:** ${r.data.staerken.join(" · ")}\n`);
        lines.push(`**Abschaltgründe:** ${r.data.abschaltgruende.join(" · ")}\n`);
        lines.push(`**Vergleich:** ${r.data.vergleich}\n`);
        lines.push(`**Zitat:** „${r.data.zitat}“\n`);
        lines.push(`**Fazit:** ${r.data.fazit}\n`);
      }
    }
  }
  if (run.mode === "peergroup" && run.peergroups) {
    run.peergroups.forEach((g, i) => {
      lines.push(`\n## Gruppendiskussion ${i + 1}\n`);
      lines.push(`**Einzelvoten:** ${g.einzelvoten.map((v) => `${v.name} ${v.votum}/10`).join(" · ")}\n`);
      lines.push(`**Konfliktlinien:** ${g.konfliktlinien.map((c) => `\n- ${c}`).join("")}\n`);
      lines.push(`**Dominante Argumente:** ${g.dominante_argumente.map((c) => `\n- ${c}`).join("")}\n`);
      lines.push(`**Abschaltgründe:** ${g.abschaltgruende.map((c) => `\n- ${c}`).join("")}\n`);
      if (g.kippmomente.length) lines.push(`**Kippmomente:** ${g.kippmomente.map((c) => `\n- ${c}`).join("")}\n`);
      lines.push(`### Transkript\n`);
      for (const t of g.transcript) lines.push(`**${t.sprecher}:** ${t.text}\n`);
    });
  }
  lines.push(`\n---\n_Erstellt mit FormatLab (SHPG) – KI-Simulation, keine Marktforschung._`);
  return lines.join("\n");
}

export default function RunPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<RunData | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let stopped = false;
    async function poll() {
      const res = await fetch(`/api/runs/${id}`);
      if (!res.ok) {
        setNotFound(true);
        return;
      }
      const d: RunData = await res.json();
      if (stopped) return;
      setData(d);
      if (d.run.status === "running") timer = setTimeout(poll, 2500);
    }
    poll();
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
    };
  }, [id]);

  if (notFound) return <p className="sub">Test nicht gefunden. <Link href="/" style={{ color: "var(--rot)" }}>Zurück</Link></p>;
  if (!data) return <p className="sub">Lade …</p>;

  const { run, project, personas } = data;
  const modeLabel = run.mode === "interview" ? "Einzelinterviews" : "Peer-Group";

  function exportMarkdown() {
    const md = buildMarkdown(data!);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `formatlab-${project.titel.toLowerCase().replace(/[^a-z0-9äöüß]+/gi, "-")}-${run.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <p className="no-print" style={{ marginBottom: 14, fontSize: 13 }}>
        <Link href={`/projects/${project.id}`} style={{ color: "var(--muted)" }}>
          ← Zurück zu „{project.titel}“
        </Link>
      </p>

      <h1 className="hl">
        Report<span className="rot">.</span>
      </h1>
      <p className="sub" style={{ marginBottom: 14 }}>
        <strong style={{ color: "var(--ink)" }}>{project.titel}</strong> · {modeLabel} · {personas.length}{" "}
        Personas · {run.durchlaeufe} Durchl. ·{" "}
        {new Date(run.createdAt).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" })}
      </p>
      <div style={{ display: "flex", gap: 8, marginBottom: 22, flexWrap: "wrap" }} >
        {run.demo && <span className="chip demo">Demo-Modus – Beispieldaten</span>}
        {run.status === "done" && (
          <>
            <button className="btn small no-print" onClick={exportMarkdown}>Markdown exportieren</button>
            <button className="btn small no-print" onClick={() => window.print()}>Drucken / PDF</button>
          </>
        )}
      </div>

      {run.status === "running" && (
        <div className="card">
          <p>
            <span className="spinner" />
            <strong>Test läuft:</strong> {run.progress}
          </p>
          <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 8 }}>
            Die Seite aktualisiert sich automatisch. Echte Simulationen können je nach Umfang einige
            Minuten dauern.
          </p>
        </div>
      )}

      {run.status === "error" && (
        <div className="error-box">
          <strong>Der Test wurde abgebrochen:</strong> {run.error}
          <p style={{ marginTop: 8, fontSize: 13, color: "var(--ink2)" }}>
            Typische Ursachen: fehlender/ungültiger API-Key, Netzwerkprobleme, Rate-Limits. Test einfach
            neu starten – bereits angelegte Formate und Personas bleiben erhalten.
          </p>
        </div>
      )}

      {run.status !== "error" && <MethodikBox run={run} personaCount={personas.length} />}

      {run.mode === "interview" && run.interviews && run.interviews.length > 0 && (
        <>
          <h2 className="section">
            Scores nach <span className="rot">Persona</span>.
          </h2>
          <div className="card">
            <p className="meta" style={{ marginBottom: 10 }}>
              Balken = Mittelwert über {run.durchlaeufe} Durchl. · heller Bereich = Streuung (min–max) · Skala 1–10, hart verankert
            </p>
            {personas.map((p) => {
              const rs = run.interviews!.filter((r) => r.personaId === p.id);
              if (!rs.length) return null;
              return (
                <div key={p.id} style={{ marginBottom: 18 }}>
                  <p style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                    {p.name}, {p.alter} <span className="meta">· {p.rolle}</span>
                  </p>
                  <ScoreBar label="Erstinteresse" values={rs.map((r) => r.data.erstinteresse)} />
                  <ScoreBar label="Dranbleib-Faktor" values={rs.map((r) => r.data.dranbleibfaktor)} />
                  <ScoreBar label="Weiterempfehlung" values={rs.map((r) => r.data.weiterempfehlung)} />
                </div>
              );
            })}
          </div>
        </>
      )}

      {run.mode === "peergroup" && run.peergroups && run.peergroups.length > 0 && (
        <>
          <h2 className="section">
            Einzelvoten der <span className="rot">Gruppen</span>.
          </h2>
          <div className="card">
            <p className="meta" style={{ marginBottom: 10 }}>Schlussvotum pro Persona und Gruppendiskussion · Skala 1–10, hart verankert</p>
            {personas.map((p) => {
              const votes = run.peergroups!
                .map((g) => g.einzelvoten.find((v) => v.name.toLowerCase().startsWith(p.name.toLowerCase()))?.votum)
                .filter((v): v is number => typeof v === "number");
              if (!votes.length) return null;
              return <ScoreBar key={p.id} label={`${p.name}, ${p.alter}`} values={votes} />;
            })}
          </div>
        </>
      )}

      {run.synthesis && (
        <>
          <h2 className="section">
            Synthese<span className="rot">.</span>
          </h2>
          <div className="card">
            <p style={{ fontSize: 14.5, lineHeight: 1.65 }}>{run.synthesis.gesamteinschaetzung}</p>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 6 }}>Kernbefunde</h3>
            {run.synthesis.kernbefunde.map((b, i) => (
              <div className="befund" key={i}>
                <span className={`konf ${b.konfidenz}`}>{b.konfidenz}</span>
                <div className="txt">
                  {b.befund}
                  <div className="why">{b.begruendung}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid2">
            <div className="card">
              <h3>Chancen</h3>
              <ul className="plainlist">{run.synthesis.chancen.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </div>
            <div className="card">
              <h3>Risiken</h3>
              <ul className="plainlist">{run.synthesis.risiken.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </div>
          </div>

          <div className="card">
            <h3>Offene Fragen – braucht echte Forschung oder Tests</h3>
            <ul className="plainlist">{run.synthesis.offene_fragen.map((c, i) => <li key={i}>{c}</li>)}</ul>
          </div>

          <div className="card" style={{ borderColor: "var(--rot-dunkel)" }}>
            <h3>Nächster Schritt</h3>
            <p style={{ fontSize: 14 }}>{run.synthesis.naechster_schritt}</p>
          </div>
        </>
      )}

      {run.mode === "interview" && run.interviews && run.interviews.length > 0 && (
        <>
          <h2 className="section">
            Interviews im <span className="rot">Detail</span>.
          </h2>
          {personas.map((p) => {
            const rs = run.interviews!.filter((r) => r.personaId === p.id);
            if (!rs.length) return null;
            return (
              <details key={p.id}>
                <summary>
                  {p.name}, {p.alter} · {p.rolle}
                </summary>
                <div className="inner">
                  {rs.map((r) => (
                    <div key={r.iteration} style={{ padding: "12px 0", borderBottom: "1px solid var(--line)" }}>
                      <p className="meta" style={{ marginBottom: 6 }}>
                        Durchlauf {r.iteration} · Erstinteresse {r.data.erstinteresse}/10 · Dranbleib {r.data.dranbleibfaktor}/10 · Weiterempfehlung {r.data.weiterempfehlung}/10
                      </p>
                      <p style={{ fontSize: 13.5, marginBottom: 6 }}>
                        <strong>Stärken:</strong> {r.data.staerken.join(" · ")}
                      </p>
                      <p style={{ fontSize: 13.5, marginBottom: 6 }}>
                        <strong>Abschaltgründe:</strong> {r.data.abschaltgruende.join(" · ")}
                      </p>
                      <p style={{ fontSize: 13.5, marginBottom: 6 }}>
                        <strong>Vergleich:</strong> {r.data.vergleich}
                      </p>
                      <p style={{ fontSize: 13.5, marginBottom: 6, color: "var(--rot)" }}>„{r.data.zitat}“</p>
                      <p style={{ fontSize: 13.5, color: "var(--ink2)" }}>{r.data.fazit}</p>
                    </div>
                  ))}
                </div>
              </details>
            );
          })}
        </>
      )}

      {run.mode === "peergroup" && run.peergroups && run.peergroups.length > 0 && (
        <>
          <h2 className="section">
            Diskussionen im <span className="rot">Detail</span>.
          </h2>
          {run.peergroups.map((g, i) => (
            <details key={i}>
              <summary>Gruppendiskussion {i + 1}</summary>
              <div className="inner">
                <h3 style={{ fontSize: 14, margin: "10px 0 6px" }}>Konfliktlinien</h3>
                <ul className="plainlist">{g.konfliktlinien.map((c, j) => <li key={j}>{c}</li>)}</ul>
                <h3 style={{ fontSize: 14, margin: "14px 0 6px" }}>Dominante Argumente</h3>
                <ul className="plainlist">{g.dominante_argumente.map((c, j) => <li key={j}>{c}</li>)}</ul>
                {g.kippmomente.length > 0 && (
                  <>
                    <h3 style={{ fontSize: 14, margin: "14px 0 6px" }}>Kippmomente</h3>
                    <ul className="plainlist">{g.kippmomente.map((c, j) => <li key={j}>{c}</li>)}</ul>
                  </>
                )}
                <h3 style={{ fontSize: 14, margin: "14px 0 6px" }}>Einzelvoten</h3>
                <ul className="plainlist">
                  {g.einzelvoten.map((v, j) => (
                    <li key={j}>
                      <strong>{v.name}: {v.votum}/10</strong> – {v.begruendung}
                    </li>
                  ))}
                </ul>
                <h3 style={{ fontSize: 14, margin: "14px 0 6px" }}>Transkript</h3>
                <div className="transcript">
                  {g.transcript.map((t, j) => (
                    <div className="line" key={j}>
                      <span className={`who ${t.sprecher === "Moderation" ? "mod" : ""}`}>{t.sprecher}</span>
                      <br />
                      {t.text}
                    </div>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </>
      )}
    </>
  );
}
