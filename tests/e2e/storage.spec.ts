import { test, expect, type Page } from "@playwright/test";

async function seed(page: Page, version: number, value: unknown) {
  await page.goto("/art/arena.webp");
  await page.evaluate(
    async ({ version, value }) =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("quizarena-preview", version);
        request.onupgradeneeded = () =>
          request.result
            .createObjectStore("settings")
            .put(value, "local-player");
        request.onsuccess = () => {
          request.result.close();
          resolve();
        };
        request.onerror = () => reject(request.error);
      }),
    { version, value },
  );
}
async function fillPlayer(page: Page, name: string) {
  await page.getByRole("button", { name: "Get started" }).click();
  await page.getByLabel("Nickname").fill(name);
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Skip interests" }).click();
}
test("unavailable storage requires explicit temporary mode", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "indexedDB", {
      get() {
        throw new Error("Storage unavailable");
      },
    }),
  );
  await page.goto("/");
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "Storage unavailable",
  );
  await page.getByRole("button", { name: "Use temporary mode" }).click();
  await fillPlayer(page, "Visitor");
  await page.getByRole("button", { name: "Enter the arena" }).click();
  await expect(
    page.getByRole("heading", { name: "Welcome, Visitor." }),
  ).toBeVisible();
  await expect(page.getByText(/Temporary mode · Changes/)).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Use temporary mode" }),
  ).toBeVisible();
});
test("valid v1 player and light theme migrate", async ({ page }) => {
  await seed(page, 1, {
    version: 1,
    profile: {
      id: "71cddc08-74ac-4bb6-b432-136b95e0aa90",
      createdAt: "2026-01-01T12:00:00.000Z",
      avatar: 1,
      nickname: "Returning",
      interests: [],
    },
    theme: "light",
  });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Welcome, Returning." }),
  ).toBeVisible();
  await expect(
    page.getByRole("combobox", { name: "Theme", exact: true }),
  ).toHaveValue("light");
});
for (const version of [1, 2])
  test(
    "corrupt version " + version + " can be reset with confirmation",
    async ({ page }) => {
      await seed(page, version, { damaged: true });
      await page.goto("/");
      await expect(page.getByRole("main").getByRole("alert")).toContainText(
        "could not be read",
      );
      await page.getByRole("button", { name: "Reset saved data" }).click();
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Reset local data" })
        .click();
      await expect(
        page.getByRole("button", { name: "Get started" }),
      ).toBeVisible();
      await page.reload();
      await expect(
        page.getByRole("button", { name: "Get started" }),
      ).toBeVisible();
    },
  );
test("future database version remains protected", async ({ page }) => {
  await seed(page, 3, { future: true });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Use temporary mode" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Reset saved data" }),
  ).toHaveCount(0);
});
test("failed save preserves draft and retry succeeds", async ({ page }) => {
  await page.goto("/");
  await fillPlayer(page, "Player");
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args) {
      IDBObjectStore.prototype.put = original;
      throw new DOMException(
        "Storage quota exceeded for " + args.length + " arguments",
        "QuotaExceededError",
      );
    };
  });
  await page.getByRole("button", { name: "Enter the arena" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "Storage quota exceeded",
  );
  await expect(
    page.getByRole("heading", { name: "How to play" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Enter the arena" }).click();
  await expect(
    page.getByRole("heading", { name: "Welcome, Player." }),
  ).toBeVisible();
});
test("a stale tab cannot replace an existing player", async ({
  page,
  context,
}) => {
  await context.addInitScript(() =>
    Object.defineProperty(window, "BroadcastChannel", { value: undefined }),
  );
  const other = await context.newPage();
  await page.goto("/");
  await fillPlayer(page, "First");
  await other.goto("/");
  await fillPlayer(other, "Second");
  await page.getByRole("button", { name: "Enter the arena" }).click();
  await expect(
    page.getByRole("heading", { name: "Welcome, First." }),
  ).toBeVisible();
  await other.getByRole("button", { name: "Enter the arena" }).click();
  await expect(other.getByRole("main").getByRole("alert")).toContainText(
    "another tab",
  );
  await other.getByRole("button", { name: "Retry storage" }).click();
  await expect(
    other.getByRole("heading", { name: "Welcome, First." }),
  ).toBeVisible();
});

test("reset in another tab clears a stale onboarding draft",async({page,context})=>{
  await page.goto("/");await fillPlayer(page,"Owner");
  await page.getByRole("button",{name:"Enter the arena"}).click();
  await expect(page.getByRole("heading",{name:"Welcome, Owner."})).toBeVisible();
  const other=await context.newPage();
  await other.goto("/#settings");
  await other.getByRole("button",{name:"Reset local data"}).click();
  await other.getByRole("dialog").getByRole("button",{name:"Reset local data"}).click();
  await page.bringToFront();
  await expect(page.getByRole("button",{name:"Get started"})).toBeVisible();
  await page.getByRole("button",{name:"Get started"}).click();
  await expect(page.getByLabel("Nickname")).toHaveValue("");
});
