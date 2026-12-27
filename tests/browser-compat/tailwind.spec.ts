import { test, expect, type Locator } from "@playwright/test";

const RED_500 = "oklch(0.637 0.237 25.331)";
const GREEN_500 = "oklch(0.723 0.219 149.579)";

const css = (locator: Locator, property: string) =>
  locator.evaluate(
    (el, name) => getComputedStyle(el).getPropertyValue(name),
    property,
  );

/** The value of a theme variable at an element, as a computed color. */
const themeColor = (locator: Locator, name: string) =>
  locator.evaluate((el, variable) => {
    const probe = el.appendChild(document.createElement("i"));
    probe.style.color = `var(${variable})`;
    const { color } = getComputedStyle(probe);
    probe.remove();
    return color;
  }, name);

test.beforeEach(async ({ page }) => {
  await page.goto("/tailwind.html");
  await page.getByRole("alertdialog").waitFor();
});

const button = { name: "Styled", includeHidden: true, exact: true };

test("Tailwind classes win over a component's own styles", async ({ page }) => {
  const styled = page.getByRole("button", button);
  await expect(styled).toHaveCSS("background-color", RED_500);
  await expect(styled).toHaveCSS("padding-left", "40px");
  await expect(styled).toHaveCSS("border-top-left-radius", "0px");

  const input = page.getByLabel("Styled input");
  await expect(input).toHaveCSS("background-color", RED_500);
  await expect(input).toHaveCSS("border-top-width", "4px");
  await expect(page.getByTestId("card")).toHaveCSS("padding-left", "40px");
  await expect(page.getByTestId("skeleton")).toHaveCSS("height", "80px");
  await expect(page.locator(".sora-pagination__next")).toHaveCSS(
    "display",
    "none",
  );
});

test("a hover class wins over the component's hover style", async ({
  page,
}) => {
  await page.keyboard.press("Escape");
  await expect(page.getByRole("alertdialog")).toBeHidden();
  const styled = page.getByRole("button", button);
  await styled.hover();
  await expect(styled).toHaveCSS("background-color", GREEN_500);
});

test("Tailwind classes win inside a small alert dialog", async ({ page }) => {
  await expect(page.getByRole("alertdialog")).toHaveCSS("padding-left", "40px");
  await expect(page.getByText("Delete it?")).toHaveCSS("color", RED_500);
  await expect(page.getByRole("button", { name: "Delete" })).toHaveCSS(
    "background-color",
    RED_500,
  );
});

test("Tailwind's reset leaves the components alone", async ({ page }) => {
  const plain = page.getByRole("button", {
    name: "Plain",
    includeHidden: true,
  });
  await expect(plain).toHaveCSS("padding-left", "16px");
  await expect(plain).toHaveCSS("border-top-left-radius", "8px");
  expect(await css(plain, "background-color")).toBe(
    await themeColor(plain, "--ui-primary"),
  );
  await expect(page.getByLabel("Plain input")).toHaveCSS(
    "border-top-width",
    "1px",
  );
});

test("theme classes follow the nearest ThemeScope", async ({ page }) => {
  const sky = page.getByTestId("sky");
  const midnight = page.getByTestId("midnight");
  for (const box of [sky, midnight]) {
    expect(await css(box, "background-color")).toBe(
      await themeColor(box, "--ui-primary"),
    );
  }
  expect(await css(sky, "background-color")).not.toBe(
    await css(midnight, "background-color"),
  );
  const radius = (box: Locator) =>
    box.evaluate((el) => {
      const probe = el.appendChild(document.createElement("i"));
      probe.style.borderRadius = "var(--ui-radius)";
      const value = getComputedStyle(probe).borderTopLeftRadius;
      probe.remove();
      return value;
    });
  for (const box of [sky, midnight]) {
    await expect(box).toHaveCSS("border-top-left-radius", await radius(box));
  }
});
