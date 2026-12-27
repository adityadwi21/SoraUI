import { test, expect } from "@playwright/test";

test.describe("Menus", () => {
  test.beforeEach(({ page }) => page.goto("/?case=menus"));

  test("Dropdown works from the keyboard", async ({ page }) => {
    const trigger = page.getByRole("button", { name: "Actions" });
    const item = (name: string) => page.getByRole("menuitem", { name });
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    await expect(item("Edit")).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(item("Share")).toBeFocused();
    await page.keyboard.press("e");
    await expect(item("Edit")).toBeFocused();
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("result")).toHaveText("share");
    await expect(page.getByRole("menu")).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("Dropdown opens with Enter and closes with Tab", async ({ page }) => {
    await page.getByRole("button", { name: "Actions" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("menuitem", { name: "Edit" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("menu")).toBeHidden();
    await expect(page.getByRole("combobox", { name: "Fruit" })).toBeFocused();
  });

  test("Select works from the keyboard", async ({ page }) => {
    const select = page.getByRole("combobox", { name: "Fruit" });
    const option = (name: string) => page.getByRole("option", { name });
    await select.focus();
    await page.keyboard.press("ArrowDown");
    await expect(option("Apple")).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await expect(option("Durian")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(select).toHaveText("Durian");
    await expect(select).toBeFocused();
    // Opens on the current choice
    await page.keyboard.press("Enter");
    await expect(option("Durian")).toBeFocused();
    await page.keyboard.press("b");
    await expect(option("Banana")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(select).toHaveText("Durian");
  });

  test("Menubar works from the keyboard", async ({ page }) => {
    const item = (name: string) => page.getByRole("menuitem", { name });
    await item("File").focus();
    await page.keyboard.press("ArrowRight");
    await expect(item("View")).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowDown");
    await expect(item("New")).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(item("Open")).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(item("Zoom")).toBeFocused();
    await expect(item("New")).toBeHidden();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("result")).toHaveText("zoom");
    await expect(item("View")).toBeFocused();
  });

  test("NavigationMenu links are next in the tab order", async ({ page }) => {
    await page.getByRole("button", { name: "Products" }).focus();
    await page.keyboard.press("Enter");
    const billing = page.getByRole("link", { name: "Billing" });
    await expect(billing).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Analytics" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(billing).toBeHidden();
    await expect(page.getByRole("button", { name: "Products" })).toBeFocused();
  });
});

test.describe("ContextMenu", () => {
  test.beforeEach(({ page }) => page.goto("/?case=context-menu"));

  test("opens on right click and works from the keyboard", async ({ page }) => {
    const item = (name: string) => page.getByRole("menuitem", { name });
    await page.getByTestId("area").click({
      button: "right",
      position: { x: 60, y: 100 },
    });
    await expect(page.getByRole("menu")).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(item("Copy")).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(item("Rename")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("result")).toHaveText("rename");
    await expect(page.getByRole("menu")).toBeHidden();
  });
});
