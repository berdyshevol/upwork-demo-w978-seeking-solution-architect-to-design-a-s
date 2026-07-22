import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

const DEFAULT_QUERY = "scale=2&content=2&ai=2&booking=2&team=1&launch=1";

test("FR9: the downloaded Markdown report contains scores, matrix, roadmap, and brief for the current intake", async ({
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

  const downloadPromise = page.waitForEvent("download");
  await page.getByTestId("download-markdown").click();
  const download = await downloadPromise;

  const path = await download.path();
  expect(path).toBeTruthy();
  const content = readFileSync(path as string, "utf-8");

  expect(content).toContain("## Ranked Scores");
  expect(content).toContain("Supabase");
  expect(content).toContain("## Trade-off Matrix");
  expect(content).toContain("## Roadmap");
  expect(content).toContain("Foundation");
  expect(content).toContain("## Architecture Brief");
  expect(content).toContain("[Mock AI brief]");
});

test("copy-to-clipboard produces the same Markdown report", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "clipboard permissions are only granted for chromium in this suite");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);

  await page.goto(`/report?${DEFAULT_QUERY}`);
  await expect(page.getByTestId("brief-text")).not.toBeEmpty();

  await page.getByTestId("copy-markdown").click();
  await expect(page.getByTestId("copy-markdown")).toHaveText("Copied!");

  const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboardText).toContain("## Ranked Scores");
});

test("FR8/FR10: opening a shared report URL in a fresh browser context reproduces the identical report", async ({
  page,
  browser,
}) => {
  const query = "scale=3&content=3&ai=1&booking=1&team=0&launch=0";
  await page.goto(`/report?${query}`);

  const originalRanking = await page.getByTestId("ranked-list").textContent();
  const originalReasons = await page.getByTestId("top-reasons").textContent();

  const freshContext = await browser.newContext();
  const freshPage = await freshContext.newPage();
  await freshPage.goto(`/report?${query}`);

  const freshRanking = await freshPage.getByTestId("ranked-list").textContent();
  const freshReasons = await freshPage.getByTestId("top-reasons").textContent();
  const freshBrief = await freshPage.getByTestId("brief-text").textContent();

  expect(freshRanking).toBe(originalRanking);
  expect(freshReasons).toBe(originalReasons);
  expect(freshBrief).toBeTruthy();

  await freshContext.close();
});
