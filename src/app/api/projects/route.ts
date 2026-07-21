import { NextResponse } from "next/server";
import { mutate, newId, readDb } from "@/lib/store";
import { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = readDb();
  const projects = [...db.projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return NextResponse.json(
    projects.map((p) => ({
      ...p,
      runCount: db.runs.filter((r) => r.projectId === p.id).length,
    }))
  );
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.titel?.trim() || !body.logline?.trim()) {
    return NextResponse.json({ error: "Titel und Logline sind Pflichtfelder." }, { status: 400 });
  }
  const project: Project = {
    id: newId("prj"),
    titel: String(body.titel).trim(),
    genre: String(body.genre || "").trim(),
    logline: String(body.logline).trim(),
    beschreibung: String(body.beschreibung || "").trim(),
    zielgruppe: String(body.zielgruppe || "").trim(),
    plattform: String(body.plattform || "").trim(),
    usp: String(body.usp || "").trim(),
    referenzformate: String(body.referenzformate || "").trim(),
    createdAt: new Date().toISOString(),
  };
  mutate((db) => db.projects.push(project));
  return NextResponse.json(project);
}
