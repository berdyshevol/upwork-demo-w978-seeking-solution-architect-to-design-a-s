import { expect, test } from "@playwright/test";

const DEFAULT_QUERY = "scale=2&content=2&ai=2&booking=2&team=1&launch=1";

test("FR5: the architecture diagram's data and AI layers match the ranked #1 candidate", async ({ page }) => {
  await page.goto(`/report?${DEFAULT_QUERY}`);

  const topName = await page.getByTestId("ranked-list").locator("li").first().textContent();
  expect(topName).toContain("Supabase");

  await expect(page.getByTestId("diagram-data-layer")).toHaveText("Supabase Postgres (RLS)");
  await expect(page.getByTestId("diagram-ai-layer")).toHaveText("Supabase pgvector");
});

test("FR5 (dedicated team): diagram layers switch to the new top candidate", async ({ page }) => {
  await page.goto(`/report?scale=2&content=2&ai=2&booking=2&team=3&launch=1`);

  const topName = await page.getByTestId("ranked-list").locator("li").first().textContent();
  expect(topName).toContain("AWS");

  await expect(page.getByTestId("diagram-data-layer")).toHaveText("Amazon RDS / DynamoDB");
  await expect(page.getByTestId("diagram-ai-layer")).toHaveText("Amazon Bedrock + OpenSearch Vector");
});

test("FR6: a 3-phase roadmap is shown and durations shrink as time-to-launch tightens", async ({ page }) => {
  await page.goto(`/report?scale=2&content=2&ai=2&booking=2&team=1&launch=0`);
  await expect(page.getByTestId("roadmap-phase-0")).toBeVisible();
  await expect(page.getByTestId("roadmap-phase-1")).toBeVisible();
  await expect(page.getByTestId("roadmap-phase-2")).toBeVisible();
  const relaxedDuration = await page.getByTestId("roadmap-duration-0").textContent();

  await page.goto(`/report?scale=2&content=2&ai=2&booking=2&team=1&launch=2`);
  const sprintDuration = await page.getByTestId("roadmap-duration-0").textContent();

  const parseMaxWeeks = (text: string | null) => Number(text?.split("–")[1]?.replace(/\D+/g, ""));
  expect(parseMaxWeeks(sprintDuration)).toBeLessThan(parseMaxWeeks(relaxedDuration));
});
