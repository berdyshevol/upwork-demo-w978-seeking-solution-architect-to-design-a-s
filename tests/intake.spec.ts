import { expect, test } from "@playwright/test";

test("FR1: intake presents 6 decision inputs with a rubric explanation", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByTestId("intake-scale")).toBeVisible();
  await expect(page.getByTestId("intake-content")).toBeVisible();
  await expect(page.getByTestId("intake-ai")).toBeVisible();
  await expect(page.getByTestId("intake-booking")).toBeVisible();
  await expect(page.getByTestId("intake-team")).toBeVisible();
  await expect(page.getByTestId("intake-launch")).toBeVisible();

  await expect(page.getByText(/8 criteria/i)).toBeVisible();
});

test("submitting the intake encodes answers in the /report URL", async ({ page }) => {
  await page.goto("/");

  await page.getByTestId("intake-scale").selectOption("3");
  await page.getByTestId("intake-content").selectOption("1");
  await page.getByTestId("intake-ai").selectOption("0");
  await page.getByTestId("intake-booking").selectOption("2");
  await page.getByTestId("intake-team").selectOption("2");
  await page.getByTestId("intake-launch").selectOption("2");

  await page.getByTestId("compare-button").click();

  await page.waitForURL(/\/report\?/);
  const url = new URL(page.url());
  expect(url.searchParams.get("scale")).toBe("3");
  expect(url.searchParams.get("content")).toBe("1");
  expect(url.searchParams.get("ai")).toBe("0");
  expect(url.searchParams.get("booking")).toBe("2");
  expect(url.searchParams.get("team")).toBe("2");
  expect(url.searchParams.get("launch")).toBe("2");

  await expect(page.getByTestId("ranked-list")).toBeVisible();
});
