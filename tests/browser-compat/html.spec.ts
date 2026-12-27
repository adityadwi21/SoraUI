import { expect, test, type Page } from "@playwright/test";

async function open(page: Page) {
  await page.goto("/html.html");
  await page.waitForSelector("html[data-ready]");
}

for (const isOld of [false, true])
  test.describe(isOld ? "without commandfor and closedby" : "dialog", () => {
    test.beforeEach(async ({ page }) => {
      if (isOld)
        await page.addInitScript(() => {
          Reflect.deleteProperty(
            HTMLButtonElement.prototype,
            "commandForElement",
          );
          Reflect.deleteProperty(HTMLDialogElement.prototype, "closedBy");
          // Runs after html.js and keeps the browser from doing it as well
          window.addEventListener("click", (event) => event.preventDefault());
          const { getAttribute } = Element.prototype;
          Element.prototype.getAttribute = function (name) {
            return getAttribute.call(
              this,
              name === "closedby" ? "data-closedby" : name,
            );
          };
          document.addEventListener("DOMContentLoaded", () => {
            for (const el of document.querySelectorAll("[closedby]")) {
              el.setAttribute("data-closedby", "any");
              el.removeAttribute("closedby");
            }
          });
        });
      await open(page);
    });

    test("opens, holds focus and gives it back", async ({ page }) => {
      const dialog = page.getByRole("dialog", { name: "Terms" });
      await page.getByRole("button", { name: "Open dialog" }).click();
      await expect(dialog).toBeVisible();
      await expect(page.getByLabel("Name")).toBeFocused();
      await dialog.getByRole("button", { name: "Close" }).click();
      await expect(dialog).toBeHidden();

      await page.getByRole("button", { name: "Open dialog" }).press("Enter");
      await expect(dialog).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(
        page.getByRole("button", { name: "Open dialog" }),
      ).toBeFocused();
    });

    test("closes with a click outside only when asked", async ({ page }) => {
      await page.getByRole("button", { name: "Open dialog" }).click();
      const dialog = page.getByRole("dialog", { name: "Terms" });
      await dialog.click({ position: { x: 5, y: 5 } });
      await expect(dialog).toBeVisible();
      await page.mouse.click(5, 5);
      await expect(dialog).toBeHidden();

      await page.getByRole("button", { name: "Delete" }).click();
      const alert = page.getByRole("alertdialog");
      await page.mouse.click(5, 5);
      await expect(alert).toBeVisible();
    });
  });

test("menu opens at its button and follows it", async ({ page }) => {
  await open(page);
  const button = page.getByRole("button", { name: "Actions" });
  const menu = page.getByRole("menu");
  await button.click();
  await expect(menu).toBeVisible();

  const gap = async () => {
    const a = (await button.boundingBox())!;
    const b = (await menu.boundingBox())!;
    return {
      // "+ 0" turns -0 into 0
      y: Math.round(b.y - a.y - a.height) + 0,
      x: Math.round(b.x + b.width - a.x - a.width) + 0,
    };
  };
  await expect.poll(gap).toEqual({ x: 0, y: 4 });
  await page.evaluate(() => window.scrollBy(0, 40));
  await expect.poll(gap).toEqual({ x: 0, y: 4 });

  await page.getByRole("menuitem", { name: "Edit" }).click();
  await expect(menu).toBeHidden();
});

test("menu works with the keyboard", async ({ page }) => {
  await open(page);
  const button = page.getByRole("button", { name: "Actions" });
  const item = (name: string) => page.getByRole("menuitem", { name });
  await button.focus();
  await page.keyboard.press("ArrowDown");
  await expect(item("Edit")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(item("Duplicate")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(item("Edit")).toBeFocused();
  await page.keyboard.press("d");
  await expect(item("Duplicate")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toBeHidden();
  await expect(button).toBeFocused();
});

test("tabs follow clicks and arrow keys", async ({ page }) => {
  await open(page);
  await page.getByRole("tab", { name: "Password" }).click();
  await expect(page.getByText("Your password")).toBeVisible();
  await expect(page.getByText("Your name")).toBeHidden();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Account" })).toBeFocused();
  await expect(page.getByText("Your name")).toBeVisible();
  await page.evaluate(() => (document.documentElement.dir = "rtl"));
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("tab", { name: "Password" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("works for markup that arrives later", async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    const { innerHTML } = document.body;
    document.body.innerHTML = innerHTML;
  });
  await page.getByRole("tab", { name: "Password" }).click();
  await expect(page.getByText("Your password")).toBeVisible();
});

test("checkbox and switch show their state without a script", async ({
  page,
}) => {
  await open(page);
  const color = (selector: string) =>
    page
      .locator(selector)
      .evaluate((el) => getComputedStyle(el).backgroundColor);
  const off = [await color(".sora-checkbox__box"), await color(".sora-switch")];
  await page.getByText("Terms", { exact: true }).click();
  await page.getByRole("switch").click();
  await expect.poll(() => color(".sora-checkbox__box")).not.toBe(off[0]);
  await expect.poll(() => color(".sora-switch")).not.toBe(off[1]);
});
