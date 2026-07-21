import { NextResponse } from "next/server";
import { mutate, readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = readDb();
  const project = db.projects.find((p) => p.id === id);
  if (!project) return NextResponse.json({ error: "Projekt nicht gefunden" }, { status: 404 });
  const runs = db.runs
    .filter((r) => r.projectId === id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(({ interviews, peergroups, synthesis, ...rest }) => rest);
  return NextResponse.json({ project, runs, personas: db.personas });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  mutate((db) => {
    db.projects = db.projects.filter((p) => p.id !== id);
    db.runs = db.runs.filter((r) => r.projectId !== id);
  });
  return NextResponse.json({ ok: true });
}
