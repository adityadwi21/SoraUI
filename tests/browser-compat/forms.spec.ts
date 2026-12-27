import { test, expect } from "@playwright/test";

test.describe("Form controls", () => {
  test.beforeEach(({ page }) => page.goto("/?case=forms"));

  test("Space and Enter toggle a Switch once", async ({ page }) => {
    const toggle = page.getByRole("switch", { name: "Wi-Fi" });
    await toggle.focus();
    await page.keyboard.press("Space");
    await expect(toggle).toBeChecked();
    await expect(page.getByTestId("toggles")).toHaveText("1");
    await page.keyboard.press("Enter");
    await expect(toggle).not.toBeChecked();
    await expect(page.getByTestId("toggles")).toHaveText("2");
  });

  test("Slider can be dragged", async ({ page }) => {
    const thumb = page.getByRole("slider");
    const track = (await page.locator(".sora-slider__track").boundingBox())!;
    const y = track.y + track.height / 2;
    await page.mouse.move(track.x + track.width * 0.2, y);
    await page.mouse.down();
    await page.mouse.move(track.x + track.width * 0.6, y, { steps: 5 });
    await expect(thumb).toHaveAttribute("aria-valuenow", "60");
    // The drag goes on when the pointer leaves the slider
    await page.mouse.move(track.x + track.width * 0.8, y + 80, { steps: 5 });
    await page.mouse.up();
    await expect(thumb).toHaveAttribute("aria-valuenow", "80");
    await page.mouse.move(track.x, y);
    await expect(thumb).toHaveAttribute("aria-valuenow", "80");
    await expect(thumb).toBeFocused();
  });

  test("InputOTP accepts a code that is filled in at once", async ({
    page,
  }) => {
    const first = page.getByRole("textbox", { name: "Digit 1 of 6" });
    await expect(first).toHaveAttribute("autocomplete", "one-time-code");
    await first.focus();
    // One input event with the whole code, like the keyboard's autofill
    await page.evaluate(() =>
      document.execCommand("insertText", false, "123456"),
    );
    await expect(
      page.getByRole("textbox", { name: "Digit 6 of 6" }),
    ).toHaveValue("6");
    await expect(first).toHaveValue("1");
    // Typing over a filled slot replaces its digit
    await first.press("Home");
    await first.press("9");
    await expect(first).toHaveValue("9");
  });

  test("Tabs follow the arrow keys", async ({ page }) => {
    const tab = (name: string) => page.getByRole("tab", { name });
    await tab("One").focus();
    await page.keyboard.press("ArrowRight");
    await expect(tab("Two")).toBeFocused();
    await expect(page.getByRole("tabpanel")).toHaveText("Second panel");
    await page.locator("html").evaluate((el) => (el.dir = "rtl"));
    await page.keyboard.press("ArrowLeft");
    await expect(tab("Three")).toBeFocused();
  });

  test("TreeView follows the arrow keys", async ({ page }) => {
    const item = (name: string) =>
      page.getByRole("treeitem", { name, exact: true });
    await page.getByRole("tab", { name: "One" }).focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(item("src")).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(item("src")).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("ArrowRight");
    await expect(item("app.tsx")).toBeFocused();
    await page.keyboard.press("End");
    await expect(item("README.md")).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(item("main.tsx")).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(item("src")).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(item("src")).toHaveAttribute("aria-expanded", "false");
  });
});

test("two Calendars on a page keep their own focus", async ({ page }) => {
  await page.goto("/?case=calendar");
  const second = page.getByTestId("second");
  const day = (name: string) => second.getByRole("gridcell", { name });
  await day("May 20, 2026").focus();
  await page.keyboard.press("ArrowRight");
  await expect(day("May 21, 2026")).toBeFocused();
  await page.keyboard.press("Home");
  await expect(day("May 1, 2026")).toBeFocused();
  await page.keyboard.press("PageDown");
  await expect(day("June 1, 2026")).toBeFocused();
});
