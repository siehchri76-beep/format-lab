import fs from "fs";
import path from "path";
import { DB, Persona, Project, Run } from "./types";
import { SEED_PERSONAS } from "./personas";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

function emptyDb(): DB {
  return { projects: [], personas: [...SEED_PERSONAS], runs: [] };
}

export function readDb(): DB {
  if (!fs.existsSync(DB_FILE)) {
    return emptyDb();
  }
  const raw = fs.readFileSync(DB_FILE, "utf-8");
  const db = JSON.parse(raw) as DB;
  // Neue Seed-Personas nachziehen, ohne bestehende (ggf. editierte) zu überschreiben
  for (const seed of SEED_PERSONAS) {
    if (!db.personas.some((p) => p.id === seed.id)) db.personas.push(seed);
  }
  return db;
}

function writeDb(db: DB) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf-8");
  fs.renameSync(tmp, DB_FILE);
}

// Synchrones Read-Modify-Write: im Single-User-Betrieb atomar genug,
// da Node die Mutation nicht durch andere Requests unterbrechen kann.
export function mutate<T>(fn: (db: DB) => T): T {
  const db = readDb();
  const result = fn(db);
  writeDb(db);
  return result;
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function getProject(id: string): Project | undefined {
  return readDb().projects.find((p) => p.id === id);
}

export function getRun(id: string): Run | undefined {
  return readDb().runs.find((r) => r.id === id);
}

export function getPersonas(ids?: string[]): Persona[] {
  const all = readDb().personas;
  if (!ids) return all;
  return ids.map((id) => all.find((p) => p.id === id)).filter((p): p is Persona => !!p);
}

export function updateRun(id: string, patch: Partial<Run>) {
  mutate((db) => {
    const run = db.runs.find((r) => r.id === id);
    if (run) Object.assign(run, patch);
  });
}
