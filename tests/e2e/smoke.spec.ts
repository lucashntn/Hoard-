import { expect, test } from "@playwright/test";

test("boots, wakes, and starts Night 1 without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("./?gl=1&seed=9&tier=low");
  await page.waitForFunction(() => (window as unknown as { __HOARD__?: { ready?: boolean } }).__HOARD__?.ready === true, null, { timeout: 60000 });
  await page.keyboard.press("Enter");
  await page.waitForTimeout(200);
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => (window as unknown as { __HOARD__?: { phase?: string } }).__HOARD__?.phase === "night", null, { timeout: 15000 });
  const state = await page.evaluate(() => (window as unknown as { __HOARD__: { phase: string; core: number; errors: string[] } }).__HOARD__);
  expect(state.phase).toBe("night");
  expect(state.core).toBe(350);
  expect(errors, errors.join("\n")).toEqual([]);
});
