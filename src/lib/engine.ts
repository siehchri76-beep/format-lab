import { isDemoMode, structuredCall } from "./anthropic";
import { demoInterview, demoPeergroup, demoSynthesis } from "./demo";
import { INTERVIEW_SCHEMA, PEERGROUP_SCHEMA, SYNTHESIS_SCHEMA, interviewPrompts, peergroupPrompts, synthesisPrompts } from "./prompts";
import { getPersonas, getProject, getRun, updateRun } from "./store";
import { InterviewData, InterviewResult, PeerGroupData, Synthesis } from "./types";

// Führt einen Run asynchron aus; Fortschritt und Ergebnisse werden inkrementell
// in den Store geschrieben, das UI pollt den Run-Status.
export async function executeRun(runId: string): Promise<void> {
  try {
    const run = getRun(runId);
    if (!run) throw new Error("Run nicht gefunden");
    const project = getProject(run.projectId);
    if (!project) throw new Error("Projekt nicht gefunden");
    const personas = getPersonas(run.personaIds);
    if (personas.length === 0) throw new Error("Keine Personas ausgewählt");

    const demo = run.demo;

    if (run.mode === "interview") {
      const interviews: InterviewResult[] = [];
      const total = personas.length * run.durchlaeufe;
      for (const persona of personas) {
        for (let i = 1; i <= run.durchlaeufe; i++) {
          updateRun(runId, {
            progress: `Interview ${interviews.length + 1}/${total}: ${persona.name} (Durchlauf ${i})`,
          });
          const data: InterviewData = demo
            ? demoInterview(project, persona, i)
            : await structuredCall<InterviewData>({
                ...interviewPrompts(project, persona),
                schema: INTERVIEW_SCHEMA,
                maxTokens: 8000,
              });
          interviews.push({ personaId: persona.id, iteration: i, data });
          updateRun(runId, { interviews: [...interviews] });
        }
      }
      updateRun(runId, { progress: "Synthese wird erstellt …" });
      const kontext = `${personas.length} Einzelinterviews-Personas, je ${run.durchlaeufe} unabhängige Durchläufe (Streuung beachten).`;
      const resultsJson = JSON.stringify(
        interviews.map((r) => ({ persona: personas.find((p) => p.id === r.personaId)?.name, durchlauf: r.iteration, ...r.data })),
        null,
        1
      );
      const synthesis: Synthesis = demo
        ? demoSynthesis(project)
        : await structuredCall<Synthesis>({
            ...synthesisPrompts(project, resultsJson, kontext),
            schema: SYNTHESIS_SCHEMA,
            maxTokens: 12000,
          });
      updateRun(runId, { synthesis, status: "done", progress: "Fertig", finishedAt: new Date().toISOString() });
    } else {
      const peergroups: PeerGroupData[] = [];
      for (let i = 1; i <= run.durchlaeufe; i++) {
        updateRun(runId, { progress: `Gruppendiskussion ${i}/${run.durchlaeufe} läuft …` });
        const data: PeerGroupData = demo
          ? demoPeergroup(project, personas, i)
          : await structuredCall<PeerGroupData>({
              ...peergroupPrompts(project, personas),
              schema: PEERGROUP_SCHEMA,
              maxTokens: 32000,
            });
        peergroups.push(data);
        updateRun(runId, { peergroups: [...peergroups] });
      }
      updateRun(runId, { progress: "Synthese wird erstellt …" });
      const kontext = `${run.durchlaeufe} unabhängig simulierte Gruppendiskussionen mit ${personas.length} Personas (Streuung zwischen den Gruppen beachten).`;
      const resultsJson = JSON.stringify(
        peergroups.map((g, i) => ({
          gruppe: i + 1,
          konfliktlinien: g.konfliktlinien,
          dominante_argumente: g.dominante_argumente,
          abschaltgruende: g.abschaltgruende,
          kippmomente: g.kippmomente,
          einzelvoten: g.einzelvoten,
        })),
        null,
        1
      );
      const synthesis: Synthesis = demo
        ? demoSynthesis(project)
        : await structuredCall<Synthesis>({
            ...synthesisPrompts(project, resultsJson, kontext),
            schema: SYNTHESIS_SCHEMA,
            maxTokens: 12000,
          });
      updateRun(runId, { synthesis, status: "done", progress: "Fertig", finishedAt: new Date().toISOString() });
    }
  } catch (err) {
    updateRun(runId, {
      status: "error",
      progress: "Abgebrochen",
      error: err instanceof Error ? err.message : String(err),
      finishedAt: new Date().toISOString(),
    });
  }
}

export function runIsDemo(): boolean {
  return isDemoMode();
}
