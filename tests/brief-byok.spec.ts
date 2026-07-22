import { expect, test } from "@playwright/test";

const DEFAULT_QUERY = "scale=2&content=2&ai=2&booking=2&team=1&launch=1";

test("FR7/FR8: with no AI key configured, a seeded fallback brief renders with no visible error state", async ({
  page,
}) => {
  await page.goto(`/report?${DEFAULT_QUERY}`);

  const briefText = page.getByTestId("brief-text");
  await expect(briefText).toBeVisible();
  await expect(briefText).not.toBeEmpty();

  await expect(page.getByTestId("brief-hint")).toBeVisible();
  await expect(page.getByTestId("brief-hint")).toHaveText(
    "Choose a provider and paste your API key in Settings to enable live AI."
  );

  await expect(page.getByText(/error/i)).toHaveCount(0);
});

test("BYOK gate: settings page lets you choose a provider, key, and model, and model options update per provider", async ({
  page,
}) => {
  await page.goto("/settings");

  await expect(page.getByTestId("byok-status")).toContainText("No key configured");

  await expect(page.getByTestId("settings-model").locator("option").first()).toHaveText(
    "claude-haiku-4-5 (default)"
  );

  await page.getByTestId("settings-provider").selectOption("openai");
  await expect(page.getByTestId("settings-model").locator("option").first()).toHaveText(
    "gpt-4o-mini (default)"
  );
  await expect(page.locator('label[for="settings-apikey"]')).toHaveText("OpenAI API key");

  await page.getByTestId("settings-apikey").fill("sk-test-key");
  await page.getByTestId("settings-save").click();
  await expect(page.getByTestId("settings-saved")).toBeVisible();

  await page.reload();
  await expect(page.getByTestId("byok-status")).toContainText("Live AI is enabled");

  await page.getByTestId("settings-clear").click();
  await expect(page.getByTestId("byok-status")).toContainText("No key configured");
});

test("BYOK happy path: a configured mock provider produces a live AI brief distinct from the fallback", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.localStorage.setItem(
      "byok",
      JSON.stringify({ provider: "mock", apiKey: "test", model: "mock" })
    );
  });

  await page.goto(`/report?${DEFAULT_QUERY}`);

  await expect(page.getByTestId("brief-source-mock")).toBeVisible();
  await expect(page.getByTestId("brief-text")).toContainText("[Mock AI brief]");
  await expect(page.getByTestId("brief-hint")).toHaveCount(0);
});
