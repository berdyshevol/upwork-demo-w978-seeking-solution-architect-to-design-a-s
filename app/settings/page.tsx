"use client";

import { useEffect, useState } from "react";
import { Byok, clearByok, PROVIDER_MODELS, Provider, readByok, saveByok } from "@/lib/llm";

const PROVIDERS: Exclude<Provider, "mock">[] = ["anthropic", "openai", "google"];

export default function SettingsPage() {
  const [provider, setProvider] = useState<Exclude<Provider, "mock">>("anthropic");
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState(PROVIDER_MODELS.anthropic.models[0]);
  const [saved, setSaved] = useState(false);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    const existing = readByok();
    if (existing && existing.provider !== "mock") {
      setProvider(existing.provider);
      setApiKey(existing.apiKey);
      setModel(existing.model);
      setHasKey(true);
    }
  }, []);

  function handleProviderChange(next: Exclude<Provider, "mock">) {
    setProvider(next);
    setModel(PROVIDER_MODELS[next].models[0]);
    setSaved(false);
  }

  function handleSave() {
    const byok: Byok = { provider, apiKey, model };
    saveByok(byok);
    setSaved(true);
    setHasKey(Boolean(apiKey));
  }

  function handleClear() {
    clearByok();
    setApiKey("");
    setSaved(false);
    setHasKey(false);
  }

  const providerLabel = PROVIDER_MODELS[provider].label;

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-white">Settings — Bring Your Own Key</h1>
      <p className="mt-2 text-sm text-slate-400">
        The narrative architecture brief calls an LLM directly with your own API key. Nothing is sent to any
        server we control, and your key never leaves this browser except to the provider you choose.
      </p>

      <div
        data-testid="byok-status"
        className="mt-4 rounded-md border border-slate-800 bg-slate-900/50 px-3 py-2 text-xs text-slate-400"
      >
        {hasKey ? "Live AI is enabled for this browser." : "No key configured — the report will use seeded fallback briefs."}
      </div>

      <div className="mt-6 space-y-5 rounded-xl border border-slate-800 bg-slate-900/40 p-6">
        <div>
          <label htmlFor="settings-provider" className="block text-sm font-medium text-slate-200">
            Provider
          </label>
          <select
            id="settings-provider"
            data-testid="settings-provider"
            value={provider}
            onChange={(e) => handleProviderChange(e.target.value as Exclude<Provider, "mock">)}
            className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
          >
            {PROVIDERS.map((p) => (
              <option key={p} value={p}>
                {PROVIDER_MODELS[p].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="settings-apikey" className="block text-sm font-medium text-slate-200">
            {providerLabel} API key
          </label>
          <input
            id="settings-apikey"
            data-testid="settings-apikey"
            type="password"
            autoComplete="off"
            value={apiKey}
            onChange={(e) => {
              setApiKey(e.target.value);
              setSaved(false);
            }}
            placeholder={`Paste your ${providerLabel} API key`}
            className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
          />
        </div>

        <div>
          <label htmlFor="settings-model" className="block text-sm font-medium text-slate-200">
            Model
          </label>
          <select
            id="settings-model"
            data-testid="settings-model"
            value={model}
            onChange={(e) => {
              setModel(e.target.value);
              setSaved(false);
            }}
            className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
          >
            {PROVIDER_MODELS[provider].models.map((m, index) => (
              <option key={m} value={m}>
                {m}
                {index === 0 ? " (default)" : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            data-testid="settings-save"
            onClick={handleSave}
            className="flex-1 rounded-md bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400"
          >
            Save
          </button>
          <button
            type="button"
            data-testid="settings-clear"
            onClick={handleClear}
            className="flex-1 rounded-md border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:border-slate-500"
          >
            Clear
          </button>
        </div>

        {saved && (
          <p data-testid="settings-saved" className="text-xs text-emerald-400">
            Saved to this browser's local storage.
          </p>
        )}
      </div>
    </div>
  );
}
