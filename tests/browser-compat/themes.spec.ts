import { test, expect, type Locator } from "@playwright/test";

const THEMES = [
  "sky",
  "cloud",
  "horizon",
  "aurora",
  "twilight",
  "midnight",
  "nebula",
  "eclipse",
  "starlight",
];

const background = (scope: Locator) =>
  scope.evaluate((el) =>
    getComputedStyle(el).getPropertyValue("--ui-background").trim(),
  );

for (const theme of THEMES) {
  test(`the stored theme "${theme}" is applied before React renders`, async ({
    page,
  }) => {
    await page.addInitScript(
      (id) => localStorage.setItem("soraui-theme", id),
      theme,
    );
    // Without the app's module nothing but the inline script can set the theme
    await page.route(/\/main\.tsx/, (route) => route.abort());
    await page.goto("/?case=themes", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await expect(page.locator("#root")).toBeEmpty();
  });
}

test("every theme gives the page its own background", async ({ page }) => {
  await page.goto("/?case=themes");
  await page.getByTestId("outer-scope").waitFor();
  const html = page.locator("html");
  for (const theme of THEMES) {
    await html.evaluate((el, id) => el.setAttribute("data-theme", id), theme);
    expect(await background(html), theme).not.toBe("");
  }
});

test("a nested ThemeScope does not take the parent's colors", async ({
  page,
}) => {
  await page.goto("/?case=themes");
  const outer = await background(page.getByTestId("outer-scope"));
  const inner = await background(page.getByTestId("inner-scope"));
  expect(outer).not.toBe("");
  expect(inner).not.toBe("");
  expect(outer).not.toBe(inner);
});

test("a dialog keeps the theme of the scope it was opened from", async ({
  page,
}) => {
  await page.goto("/?case=themes");
  const inner = await background(page.getByTestId("inner-scope"));
  await page.getByRole("button", { name: "Open dialog" }).click();
  expect(await background(page.getByRole("dialog"))).toBe(inner);
});
