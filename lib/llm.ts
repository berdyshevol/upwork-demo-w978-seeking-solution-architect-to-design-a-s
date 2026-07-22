export type Provider = "anthropic" | "openai" | "google" | "mock";

export interface Byok {
  provider: Provider;
  apiKey: string;
  model: string;
}

export const PROVIDER_MODELS: Record<Exclude<Provider, "mock">, { label: string; models: string[] }> = {
  anthropic: {
    label: "Anthropic",
    models: ["claude-haiku-4-5", "claude-sonnet-4-6", "claude-opus-4-7"],
  },
  openai: {
    label: "OpenAI",
    models: ["gpt-4o-mini", "gpt-4o", "o1-mini"],
  },
  google: {
    label: "Google",
    models: ["gemini-2.0-flash", "gemini-2.5-pro"],
  },
};

const BYOK_KEY = "byok";

export function readByok(): Byok | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(BYOK_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    if (!parsed.provider || !parsed.apiKey || !parsed.model) return null;
    return parsed as Byok;
  } catch {
    return null;
  }
}

export function saveByok(byok: Byok): void {
  window.localStorage.setItem(BYOK_KEY, JSON.stringify(byok));
}

export function clearByok(): void {
  window.localStorage.removeItem(BYOK_KEY);
}

export async function resolveModel(provider: Provider, apiKey: string, model: string) {
  if (provider === "anthropic") {
    const { createAnthropic } = await import("@ai-sdk/anthropic");
    return createAnthropic({ apiKey })(model);
  }
  if (provider === "openai") {
    const { createOpenAI } = await import("@ai-sdk/openai");
    return createOpenAI({ apiKey })(model);
  }
  if (provider === "google") {
    const { createGoogleGenerativeAI } = await import("@ai-sdk/google");
    return createGoogleGenerativeAI({ apiKey })(model);
  }
  throw new Error(`Unsupported provider: ${provider}`);
}
