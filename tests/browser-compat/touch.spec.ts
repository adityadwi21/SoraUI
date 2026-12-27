/** Runs on the touch projects (Android and iPhone) only. */
import { test, expect, type Page } from "@playwright/test";

/**
 * Presses a finger down and leaves it there. Playwright has no long press, and
 * iOS Safari sends no `contextmenu` event for one, so only pointer events and
 * the touchend at the end are sent.
 */
async function touch(page: Page, holdMs: number, moveBy = 0) {
  return page.getByTestId("area").evaluate(
    async (el, { holdMs, moveBy }) => {
      const box = el.getBoundingClientRect();
      const at = { clientX: box.left + 60, clientY: box.top + 100 };
      const send = (type: string, dy = 0) =>
        el.dispatchEvent(
          new PointerEvent(type, {
            ...at,
            clientY: at.clientY + dy,
            bubbles: true,
            cancelable: true,
            pointerType: "touch",
            pointerId: 7,
            isPrimary: true,
          }),
        );
      send("pointerdown");
      if (moveBy) send("pointermove", moveBy);
      await new Promise((resolve) => setTimeout(resolve, holdMs));
      send("pointerup", moveBy);
      const end = new Event("touchend", { bubbles: true, cancelable: true });
      el.dispatchEvent(end);
      return { clickSuppressed: end.defaultPrevented };
    },
    { holdMs, moveBy },
  );
}

test.describe("ContextMenu", () => {
  test.beforeEach(({ page }) => page.goto("/?case=context-menu"));

  test("opens on a long press and stays open when the finger lifts", async ({
    page,
  }) => {
    const { clickSuppressed } = await touch(page, 800);
    expect(clickSuppressed).toBe(true);
    await expect(page.getByRole("menu")).toBeVisible();
    await page.getByRole("menuitem", { name: "Copy" }).tap();
    await expect(page.getByTestId("result")).toHaveText("copy");
    await expect(page.getByRole("menu")).toBeHidden();
  });

  test("a short tap and a scroll do not open it", async ({ page }) => {
    const { clickSuppressed } = await touch(page, 50);
    expect(clickSuppressed).toBe(false);
    await touch(page, 800, 40);
    await expect(page.getByRole("menu")).toBeHidden();
    await page.getByRole("button", { name: "Photo" }).tap();
    await expect(page.getByTestId("result")).toHaveText("clicked");
  });

  test("closes when the page is tapped", async ({ page }) => {
    await touch(page, 800);
    await expect(page.getByRole("menu")).toBeVisible();
    await page.touchscreen.tap(200, 500);
    await expect(page.getByRole("menu")).toBeHidden();
  });
});

test("menus, selects and dialogs open and close with taps", async ({
  page,
}) => {
  await page.goto("/?case=menus");
  await page.getByRole("button", { name: "Actions" }).tap();
  await page.getByRole("menuitem", { name: "Share" }).tap();
  await expect(page.getByTestId("result")).toHaveText("share");
  await page.getByRole("combobox", { name: "Fruit" }).tap();
  await page.getByRole("option", { name: "Banana" }).tap();
  await expect(page.getByRole("combobox", { name: "Fruit" })).toHaveText(
    "Banana",
  );
  await page.goto("/?case=dialog");
  await page.getByRole("button", { name: "Open dialog" }).tap();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.touchscreen.tap(5, 5);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("one tap presses a button that has a Tooltip", async ({ page }) => {
  await page.goto("/?case=hover");
  await page.getByRole("button", { name: "Save" }).tap();
  await expect(page.getByTestId("result")).toHaveText("1");
  await page.waitForTimeout(400);
  await expect(page.getByRole("tooltip")).toBeHidden();
});

test("a HoverCard opens on tap and closes on a tap elsewhere", async ({
  page,
}) => {
  await page.goto("/?case=hover");
  await page.getByText("@aditya").tap();
  await expect(page.getByText("Joined in 2026")).toBeVisible();
  await page.touchscreen.tap(300, 500);
  await expect(page.getByText("Joined in 2026")).toBeHidden();
});
