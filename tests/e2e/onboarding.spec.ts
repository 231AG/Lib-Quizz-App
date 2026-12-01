import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function snapshot(page: Page, label: string) {
  await page
    .locator("img")
    .evaluateAll((nodes) =>
      Promise.all(nodes.map((node) => (node as HTMLImageElement).decode())),
    );
  await page.screenshot({
    path: "docs/qa/phase-1/" + label + ".png",
    fullPage: true,
    animations: "disabled",
  });
}
test("desktop welcome and light theme persist, keyboard starts onboarding", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Get started" })).toBeVisible();
  await snapshot(page, "welcome-dark-1440");
  await page
    .getByRole("combobox", { name: "Theme", exact: true })
    .selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(
    page.getByRole("combobox", { name: "Theme", exact: true }),
  ).toHaveValue("light");
  await snapshot(page, "welcome-light-1440");
  await page.getByRole("button", { name: "Get started" }).focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Create your player" }),
  ).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(errors).toEqual([]);
});
test("mobile onboarding, back, suggestions on return, settings, replay and reset", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Get started" })).toBeVisible();
  await snapshot(page, "welcome-dark-390");
  await page.getByRole("button", { name: "Get started" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByLabel("Nickname")).toBeFocused();
  await expect(page.getByLabel("Nickname")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await page.getByLabel("Nickname").fill("  Foday  ");
  await page.getByRole("radio", { name: "Grace avatar" }).check();
  await snapshot(page, "player-dark-390");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(page.getByLabel("Nickname")).toHaveValue("Foday");
  await expect(page.getByRole("radio", { name: "Grace avatar" })).toBeChecked();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Liberian History").uncheck();
  await snapshot(page, "interests-dark-390");
  await page.getByRole("button", { name: "Continue" }).click();
  await snapshot(page, "tutorial-dark-390");
  await page.getByRole("button", { name: "Skip tutorial" }).click();
  await expect(
    page.getByRole("heading", { name: "Welcome, Foday." }),
  ).toBeVisible();
  await snapshot(page, "home-dark-390");
  await page.reload();
  await page.getByRole("link", { name: "Play", exact: true }).click();
  await expect(page.getByLabel("Category", { exact: true })).toHaveValue(
    "General Knowledge",
  );
  await page.getByRole("link", { name: "Profile", exact: true }).click();
  await page.getByRole("link", { name: "Open settings" }).click();
  await page.getByRole("button", { name: "Replay tutorial" }).click();
  await page.getByRole("button", { name: "Back to settings" }).click();
  await page.getByRole("button", { name: "Reset local data" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Reset local data" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Reset local data" })
    .click();
  await expect(page.getByRole("button", { name: "Get started" })).toBeVisible();
});
test("320px reflow, skip interests and direct hash guard", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/#battle");
  await page.getByRole("button", { name: "Get started" }).click();
  await page.getByLabel("Nickname").fill("Tester");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Skip interests" }).click();
  await expect(
    page.getByRole("heading", { name: "How to play" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});

test("desktop navigation, responsive layouts and light-mode evidence", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/?mode=public");
  await expect(page.getByText(/Unverified questions/)).toBeVisible();
  await page.getByRole("button",{name:"Get started"}).click();
  await page.getByLabel("Nickname").fill("Foday");
  await page.getByRole("button",{name:"Continue"}).click();
  await page.getByRole("button",{name:"Skip interests"}).click();
  await page.getByRole("button",{name:"Enter the arena"}).click();
  await expect(page.getByRole("heading",{name:"Welcome, Foday."})).toBeVisible();
  await snapshot(page,"home-dark-1440");
  await page.getByRole("combobox",{name:"Theme",exact:true}).selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  for(const [title,file] of [["Play","play"],["Leaderboard","records"],["Profile","profile"],["Settings","settings"]]) {
    await page.getByRole("navigation").getByRole("link",{name:title,exact:true}).click();
    await expect(page.getByRole("link",{name:title,exact:true}).first()).toHaveAttribute("aria-current","page");
    await snapshot(page,file+"-light-1440");
  }
  await page.getByRole("button",{name:"Reset local data"}).click();
  await snapshot(page,"reset-light-1440");await page.keyboard.press("Escape");
  await page.getByRole("navigation").getByRole("link",{name:"Home",exact:true}).click();
  for(const width of [320,390,768,1024,1440]) {
    await page.setViewportSize({width,height:844});
    const overflow = await page.evaluate(()=>[...document.querySelectorAll("body *")].filter(el=>el.getBoundingClientRect().right>innerWidth+0.5).map(el=>el.tagName+"."+el.className));
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),JSON.stringify(overflow)).toBeLessThanOrEqual(width);
    if(width===390)await snapshot(page,"home-light-390");
  }
  await page.emulateMedia({colorScheme:"dark"});
  await page.getByRole("combobox",{name:"Theme",exact:true}).selectOption("system");
  await expect(page.locator("html")).toHaveCSS("color-scheme","dark");
  await page.emulateMedia({colorScheme:"light"});
  await expect(page.locator("html")).toHaveCSS("color-scheme","light");
});
