import { NextResponse } from "next/server";
import { readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = readDb();
  const run = db.runs.find((r) => r.id === id);
  if (!run) return NextResponse.json({ error: "Run nicht gefunden" }, { status: 404 });
  const project = db.projects.find((p) => p.id === run.projectId);
  const personas = db.personas.filter((p) => run.personaIds.includes(p.id));
  return NextResponse.json({ run, project, personas });
}
