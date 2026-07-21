import { NextResponse } from "next/server";
import { mutate, newId, readDb } from "@/lib/store";
import { Persona } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(readDb().personas);
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.name?.trim() || !body.kurzprofil?.trim()) {
    return NextResponse.json({ error: "Name und Kurzprofil sind Pflichtfelder." }, { status: 400 });
  }
  const persona: Persona = {
    id: newId("p"),
    name: String(body.name).trim(),
    alter: Number(body.alter) || 35,
    rolle: String(body.rolle || "").trim(),
    kurzprofil: String(body.kurzprofil).trim(),
    mediennutzung: String(body.mediennutzung || "").trim(),
    sehmotive: String(body.sehmotive || "").trim(),
    reizthemen: String(body.reizthemen || "").trim(),
    custom: true,
    aktiv: true,
  };
  mutate((db) => db.personas.push(persona));
  return NextResponse.json(persona);
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const updated = mutate((db) => {
    const p = db.personas.find((x) => x.id === body.id);
    if (!p) return null;
    const editable = ["name", "alter", "rolle", "kurzprofil", "mediennutzung", "sehmotive", "reizthemen", "aktiv"] as const;
    for (const key of editable) {
      if (key in body) (p as Record<string, unknown>)[key] = body[key];
    }
    return p;
  });
  if (!updated) return NextResponse.json({ error: "Persona nicht gefunden" }, { status: 404 });
  return NextResponse.json(updated);
}
