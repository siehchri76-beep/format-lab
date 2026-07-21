import { NextResponse } from "next/server";
import { executeRun, runIsDemo } from "@/lib/engine";
import { getProject, mutate, newId } from "@/lib/store";
import { Run, RunMode } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const mode = body.mode as RunMode;
  const personaIds: string[] = Array.isArray(body.personaIds) ? body.personaIds : [];
  const durchlaeufe = Math.min(Math.max(Number(body.durchlaeufe) || 1, 1), 3);

  if (!getProject(body.projectId)) {
    return NextResponse.json({ error: "Projekt nicht gefunden" }, { status: 404 });
  }
  if (mode !== "interview" && mode !== "peergroup") {
    return NextResponse.json({ error: "Ungültiger Modus" }, { status: 400 });
  }
  if (personaIds.length === 0) {
    return NextResponse.json({ error: "Mindestens eine Persona auswählen." }, { status: 400 });
  }
  if (mode === "peergroup" && personaIds.length < 3) {
    return NextResponse.json({ error: "Eine Peer-Group braucht mindestens 3 Personas." }, { status: 400 });
  }
  if (personaIds.length > 6) {
    return NextResponse.json({ error: "Maximal 6 Personas pro Test." }, { status: 400 });
  }

  const run: Run = {
    id: newId("run"),
    projectId: body.projectId,
    mode,
    personaIds,
    durchlaeufe,
    status: "running",
    demo: runIsDemo(),
    progress: "Gestartet …",
    createdAt: new Date().toISOString(),
  };
  mutate((db) => db.runs.push(run));

  // Fire-and-forget: der Dev-Server-Prozess bleibt am Leben, das UI pollt den Status.
  void executeRun(run.id);

  return NextResponse.json(run);
}
