import { test, expect, type Locator, type Page } from "@playwright/test";

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });

async function box(locator: Locator) {
  const rect = await locator.boundingBox();
  if (!rect) throw new Error("The element is not rendered");
  return { ...rect, right: rect.x + rect.width, bottom: rect.y + rect.height };
}

test.beforeEach(({ page }) => page.goto("/?case=position"));

test("a popover stays with its trigger when the page moves it", async ({
  page,
}) => {
  await button(page, "In scroller").click();
  const content = page.getByText("Scroller content");
  await expect(content).toBeVisible();
  // Not a pointer click, which would close the popover
  await button(page, "Show banner").evaluate((el: HTMLElement) => el.click());
  await expect
    .poll(async () => {
      const trigger = await box(button(page, "In scroller"));
      return Math.round((await box(content)).y - trigger.bottom);
    })
    .toBeLessThan(10);
  expect((await box(content)).y).toBeGreaterThanOrEqual(
    (await box(button(page, "In scroller"))).bottom,
  );
});

test("a popover hides while its trigger is scrolled out of its container", async ({
  page,
}) => {
  await button(page, "In scroller").click();
  const content = page.getByText("Scroller content");
  await expect(content).toBeVisible();
  const scroller = page.getByTestId("scroller");
  await scroller.evaluate((el) => el.scrollTo(0, 60));
  await expect(content).toBeHidden();
  await scroller.evaluate((el) => el.scrollTo(0, 0));
  await expect(content).toBeVisible();
});

test("a menu longer than the screen scrolls next to its trigger", async ({
  page,
}) => {
  await button(page, "Long menu").click();
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  const trigger = await box(button(page, "Long menu"));
  const viewport = page.viewportSize()!;
  await expect
    .poll(async () => (await box(menu)).bottom)
    .toBeLessThanOrEqual(viewport.height);
  const rect = await box(menu);
  expect(rect.y).toBeGreaterThanOrEqual(trigger.bottom);
  expect(rect.right).toBeLessThanOrEqual(viewport.width);
  await page.keyboard.press("End");
  await expect(page.getByRole("menuitem", { name: "Item 40" })).toBeInViewport({
    ratio: 1,
  });
});

test("a popover opens upwards at the bottom of the screen", async ({
  page,
}) => {
  await button(page, "At the bottom").click();
  const trigger = await box(button(page, "At the bottom"));
  await expect
    .poll(async () => (await box(page.getByText("Bottom content"))).bottom)
    .toBeLessThanOrEqual(trigger.y);
});

test("a context menu in the corner opens next to the pointer", async ({
  page,
}) => {
  const corner = await box(page.getByTestId("corner"));
  const pointer = { x: corner.right - 5, y: corner.y + 20 };
  await page.mouse.click(pointer.x, pointer.y, { button: "right" });
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  const viewport = page.viewportSize()!;
  await expect
    .poll(async () => (await box(menu)).bottom)
    .toBeLessThanOrEqual(pointer.y);
  expect((await box(menu)).right).toBeLessThanOrEqual(viewport.width);
});
