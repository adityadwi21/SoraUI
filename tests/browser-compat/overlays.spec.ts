import { test, expect, type Page } from "@playwright/test";

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });

/** Safari does not focus a button when it is clicked. */
const clickWithoutFocus = (page: Page) =>
  page.addInitScript(() => {
    addEventListener("mousedown", (e) => e.preventDefault(), true);
  });

test.describe("Dialog", () => {
  test.beforeEach(({ page }) => page.goto("/?case=dialog"));

  test("is named and described by its title and description", async ({
    page,
  }) => {
    await button(page, "Open dialog").click();
    const dialog = page.getByRole("dialog", { name: "Edit profile" });
    await expect(dialog).toHaveAttribute("aria-modal", "true");
    await expect(dialog).toHaveAccessibleDescription("Change your details.");
  });

  test("does not point to a description that is not there", async ({
    page,
  }) => {
    await button(page, "Open drawer").click();
    const drawer = page.getByRole("dialog", { name: "Filters" });
    await expect(drawer).toBeVisible();
    await expect(drawer).not.toHaveAttribute("aria-describedby");
  });

  test("Escape closes it and returns focus to the trigger", async ({
    page,
  }) => {
    await button(page, "Open dialog").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(button(page, "Open dialog")).toBeFocused();
  });

  test("Tab reaches every control of a dialog inside a dialog", async ({
    page,
  }) => {
    await button(page, "Open dialog").click();
    await button(page, "Delete account").click();
    await expect(button(page, "Cancel")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(button(page, "Delete")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(button(page, "Cancel")).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(button(page, "Delete")).toBeFocused();
  });

  test("Escape in a Combobox leaves the dialog open", async ({ page }) => {
    await button(page, "Open dialog").click();
    await page.getByPlaceholder("Search...").click();
    await expect(page.getByRole("option", { name: "Bandung" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("option", { name: "Bandung" })).toBeHidden();
    await expect(
      page.getByRole("dialog", { name: "Edit profile" }),
    ).toBeVisible();
  });

  test("a DatePicker works from the keyboard inside it", async ({ page }) => {
    await button(page, "Open dialog").click();
    await button(page, "Pick a date").focus();
    await page.keyboard.press("Enter");
    const calendar = page.getByRole("grid");
    await expect(calendar).toBeVisible();
    await expect(calendar.locator(":focus")).toHaveCount(1);
    await page.keyboard.press("ArrowRight");
    await expect(calendar.locator(":focus")).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(calendar).toBeHidden();
    await expect(
      page.getByRole("dialog", { name: "Edit profile" }),
    ).toBeVisible();
  });
});

for (const [kind, open] of [
  ["Dialog", "Open dialog"],
  ["Drawer", "Open drawer"],
] as const) {
  test(`${kind} returns focus to its trigger when clicks do not focus buttons`, async ({
    page,
  }) => {
    await clickWithoutFocus(page);
    await page.goto("/?case=dialog");
    await button(page, open).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(button(page, open)).toBeFocused();
  });
}

test("the page scrolls again after overlapping dialogs have closed", async ({
  page,
}) => {
  await page.goto("/?case=scroll-lock");
  const overflow = () => page.evaluate(() => document.body.style.overflow);
  await button(page, "Start").click();
  expect(await overflow()).toBe("hidden");
  await button(page, "Next").click();
  await expect(page.getByRole("dialog", { name: "Step one" })).toBeHidden();
  expect(await overflow()).toBe("hidden");
  await button(page, "Finish").click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await overflow()).toBe("");
});

test.describe("Popover", () => {
  test.beforeEach(({ page }) => page.goto("/?case=popover"));

  test("stays open while a Select inside it is used", async ({ page }) => {
    await button(page, "Open popover").click();
    await page.getByRole("combobox", { name: "Fruit" }).click();
    await page.getByRole("option", { name: "Banana" }).click();
    await expect(page.getByRole("combobox", { name: "Fruit" })).toHaveText(
      "Banana",
    );
    await expect(button(page, "Save")).toBeVisible();
  });

  test("closes when the page is clicked", async ({ page }) => {
    await button(page, "Open popover").click();
    await expect(button(page, "Save")).toBeVisible();
    await page.getByTestId("outside").click();
    await expect(button(page, "Save")).toBeHidden();
  });

  test("is reachable with the keyboard", async ({ page }) => {
    await button(page, "Open popover").focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("combobox", { name: "Fruit" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(button(page, "Save")).toBeFocused();
    // Leaving the end continues after the trigger, as if it were in the page
    await page.keyboard.press("Tab");
    await expect(button(page, "After")).toBeFocused();
    await expect(button(page, "Save")).toBeHidden();
  });

  test("DatePicker can be cleared without opening it", async ({ page }) => {
    const clear = page.getByRole("button", { name: "Clear selected date" });
    await clear.click();
    await expect(clear).toBeHidden();
    await expect(button(page, "Pick a date")).toBeFocused();
    await expect(page.getByRole("grid")).toBeHidden();
  });
});

test.describe("Hover content", () => {
  test.beforeEach(({ page }) => page.goto("/?case=hover"));

  test("Tooltip opens on hover and on focus", async ({ page }) => {
    await button(page, "Save").hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(page.getByRole("tooltip")).toBeHidden();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("tooltip")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("tooltip")).toBeHidden();
  });

  test("HoverCard opens on hover and on focus", async ({ page }) => {
    const card = page.getByText("Joined in 2026");
    await page.getByText("@aditya").hover();
    await expect(card).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(card).toBeHidden();
    await page.getByText("@aditya").focus();
    await expect(card).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(card).toBeHidden();
  });
});
