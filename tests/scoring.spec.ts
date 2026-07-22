import { expect, test } from "@playwright/test";

const DEFAULT_QUERY = "scale=2&content=2&ai=2&booking=2&team=1&launch=1";

test("FR2: all 5 candidates are ranked with a 0-100 score", async ({ page }) => {
  await page.goto(`/report?${DEFAULT_QUERY}`);

  const items = page.getByTestId("ranked-list").locator("li");
  await expect(items).toHaveCount(5);

  for (const id of ["supabase", "firebase", "aws", "xano", "nextjs-postgres"]) {
    const scoreText = await page.getByTestId(`score-${id}`).textContent();
    const score = Number(scoreText?.replace(/\D.*/, ""));
    expect(score).toBeGreaterThanOrEqual(0);
    expect(score).toBeLessThanOrEqual(100);
  }
});

test("FR3: top pick shows 3 reasons and 2 risks traceable to intake answers", async ({ page }) => {
  await page.goto(`/report?${DEFAULT_QUERY}`);

  const reasons = page.getByTestId("top-reasons").locator("li");
  const risks = page.getByTestId("top-risks").locator("li");
  await expect(reasons).toHaveCount(3);
  await expect(risks).toHaveCount(2);

  // Traceability: at least one reason references the AI-search answer the user picked.
  const reasonsText = (await reasons.allTextContents()).join(" ");
  const risksText = (await risks.allTextContents()).join(" ");
  expect(reasonsText + risksText).toMatch(/"High — core to discovery"|"Rich editorial|"3\+ providers"|"1–2 devs"|"National|"3 months"/);
});

test("acceptance: changing team size from 1-2 devs to dedicated platform team re-ranks candidates and changes the top pick's risks", async ({
  page,
}) => {
  await page.goto(`/report?scale=2&content=2&ai=2&booking=2&team=1&launch=1`);
  const topBefore = await page.getByTestId("ranked-list").locator("li").first().textContent();
  const risksBefore = await page.getByTestId("top-risks").locator("li").allTextContents();

  await page.goto(`/report?scale=2&content=2&ai=2&booking=2&team=3&launch=1`);
  const topAfter = await page.getByTestId("ranked-list").locator("li").first().textContent();
  const risksAfter = await page.getByTestId("top-risks").locator("li").allTextContents();

  expect(topBefore).toContain("Supabase");
  expect(topAfter).toContain("AWS");
  expect(topBefore).not.toBe(topAfter);
  expect(risksBefore.join("|")).not.toBe(risksAfter.join("|"));
});

test("FR4: the trade-off matrix shows all 5 candidates across all 8 criteria in one view, readable on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(`/report?${DEFAULT_QUERY}`);

  const matrix = page.getByTestId("tradeoff-matrix");
  await expect(matrix).toBeVisible();

  const headerCells = matrix.locator("thead th");
  await expect(headerCells).toHaveCount(6); // criterion column + 5 candidates

  const bodyRows = matrix.locator("tbody tr");
  await expect(bodyRows).toHaveCount(8); // 8 criteria

  await expect(matrix.getByText("Supabase")).toBeVisible();
  await expect(matrix.getByText("AWS (Serverless Stack)")).toBeVisible();
});
