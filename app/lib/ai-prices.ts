// Official API list prices, USD per 1M tokens, standard tier, short prompts.
// Checked 29.11.2026 on platform.claude.com/docs/en/about-claude/pricing,
// developers.openai.com/api/docs/pricing and ai.google.dev/gemini-api/docs/pricing.
export type ModelPrice = {
  id: string;
  name: string;
  vendor: "Anthropic" | "OpenAI" | "Google";
  tier: "light" | "mid" | "flagship";
  input: number;
  output: number;
  /** price of a cache hit; null = we don't count caching for this model */
  cached: number | null;
  /** previous generation: still on the price list, hidden behind a toggle */
  legacy?: boolean;
};

export const PRICES_CHECKED = "2026-11-29";

export const MODELS: ModelPrice[] = [
  { id: "haiku-5.5", name: "Claude Haiku 5.5", vendor: "Anthropic", tier: "light", input: 0.1, output: 0.5, cached: 0.01 },
  { id: "gpt-6-luna", name: "GPT-6 Luna", vendor: "OpenAI", tier: "light", input: 0.1, output: 0.5, cached: 0.01 },
  { id: "gemini-3.1-flash-lite", name: "Gemini 3.1 Flash-Lite", vendor: "Google", tier: "light", input: 0.25, output: 1.5, cached: null },
  { id: "gpt-6.1-terra", name: "GPT-6.1 Terra", vendor: "OpenAI", tier: "mid", input: 1, output: 5, cached: 0.05 },
  { id: "gemini-3.5-flash", name: "Gemini 3.5 Flash", vendor: "Google", tier: "mid", input: 1.5, output: 9, cached: null },
  { id: "sonnet-5.5", name: "Claude Sonnet 5.5", vendor: "Anthropic", tier: "mid", input: 2, output: 10, cached: 0.1 },
  { id: "gpt-6.2-sol", name: "GPT-6.2 Sol", vendor: "OpenAI", tier: "mid", input: 2, output: 10, cached: 0.1 },
  { id: "gemini-3.1-pro", name: "Gemini 3.1 Pro (preview)", vendor: "Google", tier: "flagship", input: 2, output: 12, cached: null },
  { id: "opus-5.5", name: "Claude Opus 5.5", vendor: "Anthropic", tier: "flagship", input: 4, output: 20, cached: 0.2 },
  { id: "gpt-6.2-astra", name: "GPT-6.2 Astra", vendor: "OpenAI", tier: "flagship", input: 8, output: 40, cached: 0.4 },
  { id: "fable-5.2", name: "Claude Fable 5.2", vendor: "Anthropic", tier: "flagship", input: 8, output: 40, cached: 0.2 },
  // previous generations
  { id: "haiku-4.5", name: "Claude Haiku 4.5", vendor: "Anthropic", tier: "light", input: 1, output: 5, cached: 0.1, legacy: true },
  { id: "gpt-5.6-luna", name: "GPT-5.6 Luna", vendor: "OpenAI", tier: "light", input: 0.2, output: 1.2, cached: 0.02, legacy: true },
  { id: "gpt-5.4-mini", name: "GPT-5.4 mini", vendor: "OpenAI", tier: "light", input: 0.75, output: 4.5, cached: 0.075, legacy: true },
  { id: "sonnet-5", name: "Claude Sonnet 5", vendor: "Anthropic", tier: "mid", input: 2, output: 10, cached: 0.2, legacy: true },
  { id: "sonnet-4.6", name: "Claude Sonnet 4.6", vendor: "Anthropic", tier: "mid", input: 3, output: 15, cached: 0.3, legacy: true },
  { id: "gpt-5.6-terra", name: "GPT-5.6 Terra", vendor: "OpenAI", tier: "mid", input: 2, output: 12, cached: 0.2, legacy: true },
  { id: "gpt-5.4", name: "GPT-5.4", vendor: "OpenAI", tier: "mid", input: 2.5, output: 15, cached: 0.25, legacy: true },
  { id: "opus-5", name: "Claude Opus 5", vendor: "Anthropic", tier: "flagship", input: 5, output: 25, cached: 0.5, legacy: true },
  { id: "opus-4.6", name: "Claude Opus 4.6", vendor: "Anthropic", tier: "flagship", input: 5, output: 25, cached: 0.5, legacy: true },
  { id: "gpt-5.5", name: "GPT-5.5", vendor: "OpenAI", tier: "flagship", input: 5, output: 30, cached: 0.5, legacy: true },
];

/**
 * Tokens for one dialog of n customer messages.
 * Each reply re-sends: the fixed context (instructions + knowledge base) + the whole history so far + the new message.
 */
export function dialogTokens(n: number, context: number, userMsg: number, reply: number) {
  const fixedIn = n * context; // instructions + knowledge base, sent with every reply
  const historyIn = n * userMsg + ((userMsg + reply) * n * (n - 1)) / 2;
  return { fixedIn, historyIn, out: n * reply };
}

export function monthlyCost(m: ModelPrice, dialogs: number, t: ReturnType<typeof dialogTokens>, caching: boolean) {
  const cachedRate = caching && m.cached !== null ? m.cached : m.input;
  const perDialog = (t.fixedIn * cachedRate + t.historyIn * m.input + t.out * m.output) / 1_000_000;
  return perDialog * dialogs;
}
