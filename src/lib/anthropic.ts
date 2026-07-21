import Anthropic from "@anthropic-ai/sdk";

export const MODEL = process.env.FORMATLAB_MODEL || "claude-opus-4-8";

export function isDemoMode(): boolean {
  return !process.env.ANTHROPIC_API_KEY;
}

let client: Anthropic | null = null;
function getClient(): Anthropic {
  if (!client) client = new Anthropic({ timeout: 10 * 60 * 1000, maxRetries: 3 });
  return client;
}

// Ein strukturierter Modell-Aufruf: Streaming (lange Antworten), adaptives Thinking,
// erzwungenes JSON-Schema. Wirft bei Abbruch durch Token-Limit oder Refusal.
export async function structuredCall<T>(opts: {
  system: string;
  user: string;
  schema: Record<string, unknown>;
  maxTokens: number;
}): Promise<T> {
  const stream = getClient().messages.stream({
    model: MODEL,
    max_tokens: opts.maxTokens,
    thinking: { type: "adaptive" },
    system: opts.system,
    messages: [{ role: "user", content: opts.user }],
    output_config: { format: { type: "json_schema", schema: opts.schema } },
  } as Parameters<ReturnType<typeof getClient>["messages"]["stream"]>[0]);

  const msg = await stream.finalMessage();
  if (msg.stop_reason === "max_tokens") {
    throw new Error("Antwort am Token-Limit abgeschnitten – bitte erneut starten.");
  }
  if (msg.stop_reason === "refusal") {
    throw new Error("Das Modell hat die Anfrage abgelehnt (refusal).");
  }
  const text = msg.content.find((b) => b.type === "text");
  if (!text || text.type !== "text") {
    throw new Error("Keine Textantwort vom Modell erhalten.");
  }
  return JSON.parse(text.text) as T;
}
