import AxeBuilder from "@axe-core/playwright";
import { type Page, expect, test } from "@playwright/test";

/** The same tests run under a folder when SITE_BASE is set. */
const at = (path: string) => (process.env.SITE_BASE ?? "/").slice(0, -1) + path;
const open = (page: Page, path: string) => page.goto(at(path), { waitUntil: "networkidle" });

const homes = ["villa-solenne", "casa-ondara", "penthouse-aurelio", "masseria-torrebianca", "thalassa-house", "maison-verriere", "cobertura-tejo", "quinta-da-nevoa"];
const paths = ["/", "/properties", "/properties/villa-solenne", "/properties/quinta-da-nevoa", "/about", "/contact", "/nothing-here"];

for (const path of paths)
  for (const width of [1440, 768, 390, 320])
    test(`${path} at ${width}px: accessible, no overflow, no errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && !m.text().includes("404") && errors.push(m.text()));
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      await expect(page.locator("h1")).toHaveCount(1);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
      expect(errors).toEqual([]);
    });

test("every internal link and anchor resolves", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of [...paths, ...homes.map((h) => `/properties/${h}`)]) {
    await page.goto(at(path));
    for (const href of await page.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""))) {
      expect(href, `empty link on ${path}`).not.toBe("");
      if (href.startsWith("#")) await expect(page.locator(href)).toHaveCount(1);
      else if (href.startsWith("/")) seen.add(href);
    }
  }
  expect(seen.size).toBeGreaterThan(14);
  for (const href of seen) expect((await request.get(href)).status(), href).toBe(200);
});

test("an unknown address returns 404 and a designed page", async ({ page }) => {
  expect((await page.goto(at("/nothing-here")))?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Nobody is home.");
  await page.goto(at("/properties/no-such-house"));
  await expect(page.locator("h1")).toHaveText("Nobody is home.");
});

test("each home has its own page, title and three photographs", async ({ page }) => {
  for (const id of homes) {
    await page.goto(at(`/properties/${id}`));
    const name = await page.locator("h1").innerText();
    await expect(page).toHaveTitle(new RegExp(`^${name}`));
    await expect(page.locator(".gallery-strip li")).toHaveCount(3);
    await expect(page.locator(".related .card")).toHaveCount(3);
    await expect(page.locator(".related .card-name", { hasText: name })).toHaveCount(0);
  }
});

test("home search opens Properties with the filters applied", async ({ page }) => {
  await open(page, "/");
  await page.getByLabel("Location").selectOption("Italy");
  await expect(page.getByRole("status")).toHaveText("2 homes fit");
  await page.getByLabel("Type").selectOption("Penthouses");
  await expect(page.locator(".sentence")).toContainText("penthouses");
  await expect(page.getByRole("status")).toHaveText("1 home fits");
  await page.getByRole("button", { name: "Search homes" }).click();
  await expect(page).toHaveURL(/\/properties\?type=penthouse&location=italy$/);
  await expect(page.locator(".listing .card-name")).toHaveText(["Penthouse Aurelio"]);
  await expect(page.getByRole("status")).toContainText("1 home.");
});

test("every combination of filters lists exactly the homes that match", async ({ page }) => {
  await open(page, "/properties");
  const all = await page.locator(".listing .card").evaluateAll((cards) => cards.map((c) => (c as HTMLElement).innerText));
  expect(all).toHaveLength(8);
  const values = (name: string) => page.getByLabel(name, { exact: true }).locator("option").evaluateAll((os) => os.map((o) => [(o as HTMLOptionElement).value, o.textContent ?? ""]));
  const [types, places, prices] = [await values("Type"), await values("Location"), await values("Price")];
  expect(types.length * places.length * prices.length).toBe(5 * 6 * 4);
  const limits: Record<string, [number, number]> = { "": [0, 1e12], "under-7m": [0, 6_999_999], "7m-10m": [7e6, 10e6], "over-10m": [10_000_001, 1e12] };
  for (const [t] of types) for (const [l, country] of places) for (const [p] of prices) {
    await page.getByLabel("Type", { exact: true }).selectOption(t);
    await page.getByLabel("Location", { exact: true }).selectOption(l);
    await page.getByLabel("Price", { exact: true }).selectOption(p);
    const expected = all.filter((c) => {
      const price = Number(c.match(/€([\d,]+)/)![1].replace(/,/g, ""));
      return (!t || new RegExp(`${t} in `, "i").test(c)) && (!l || c.includes(country)) && price >= limits[p][0] && price <= limits[p][1];
    }).length;
    await expect(page.locator(".listing .card"), `${t} ${l} ${p}`).toHaveCount(expected);
    await expect(page.getByRole("status")).toContainText(expected === 1 ? "1 home." : `${expected} homes.`);
  }
});

test("a shared filter address works, an empty result offers a way back, and Back returns", async ({ page }) => {
  await open(page, "/properties?type=villa&location=france&price=under-7m");
  await expect(page.getByRole("heading", { name: "Nothing matches all three" })).toBeVisible();
  await page.getByRole("button", { name: "Any price (1 home)" }).click();
  await expect(page.locator(".listing .card-name")).toHaveText(["Villa Solenne"]);
  await page.goBack();
  await expect(page.locator(".listing-empty")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".listing .card")).toHaveCount(8);
  await open(page, "/properties?type=castle");
  await expect(page.locator(".listing .card")).toHaveCount(8);
});

test("a photograph leads to its home, and Back returns to the list", async ({ page }) => {
  await open(page, "/properties");
  await page.locator(".card", { hasText: "Thalassa House" }).locator(".photo").click({ force: true });
  await expect(page).toHaveURL(/thalassa-house$/);
  await expect(page.locator("h1")).toHaveText("Thalassa House");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(page.locator(".listing .card")).toHaveCount(8);
});

for (const width of [1440, 390])
  test(`gallery moves by button, key and full screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 });
    await open(page, "/properties/casa-ondara");
    const gallery = page.locator(".gallery");
    const count = gallery.locator("> .wrap .gallery-controls p");
    await expect(count).toContainText("1 of 3");
    await gallery.getByRole("button", { name: "Next" }).first().click();
    await expect(count).toContainText("2 of 3");
    await gallery.getByRole("button", { name: "Next" }).first().click();
    await expect(count).toContainText("3 of 3");
    await page.waitForTimeout(900);
    await expect(count).toContainText("3 of 3");
    await expect(gallery.getByRole("button", { name: "Next" }).first()).toBeDisabled();
    await gallery.getByRole("button", { name: "Previous" }).first().click();
    await expect(count).toContainText("2 of 3");
    await page.waitForTimeout(700);

    await gallery.getByRole("button", { name: /^Enlarge photograph 2/ }).click();
    const viewer = page.getByRole("dialog", { name: /full screen/ });
    await expect(viewer).toBeVisible();
    await expect(viewer.locator(".gallery-controls p")).toContainText("2 of 3");
    await page.keyboard.press("ArrowRight");
    await expect(viewer.locator(".gallery-controls p")).toContainText("3 of 3");
    await expect.poll(() => viewer.locator(".viewer-strip").evaluate((s) => s.scrollLeft / s.clientWidth)).toBeCloseTo(2, 2);
    const box = (await viewer.locator(".viewer-strip li").nth(2).locator(".photo").boundingBox())!;
    expect(box.width).toBeGreaterThan(200);
    expect(box.x).toBeGreaterThanOrEqual(-1);
    expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
    await page.keyboard.press("Escape");
    await expect(viewer).toBeHidden();
    await expect(count).toContainText("3 of 3");
  });

test("the sun dial changes the hour and the description", async ({ page }) => {
  await open(page, "/properties/maison-verriere");
  const dial = page.getByLabel("Move through the day");
  await expect(page.locator(".dial-hour")).toHaveText("9:00");
  await dial.fill("21");
  await expect(page.locator(".dial-hour")).toHaveText("21:00");
  await expect(page.locator(".dial-text")).toContainText("lantern");
  await dial.press("Home");
  await expect(page.locator(".dial-text")).toContainText("top bedroom");
  await expect(dial).toHaveAttribute("aria-valuetext", /^6:00\. Early light/);
});

test("mobile navigation opens, traps focus, closes and moves", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/");
  const button = page.locator(".header > .menu-button");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await expect(button).toBeFocused();
  await button.click();
  await page.locator("#mobile-menu").getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("#mobile-menu")).toBeHidden();
});

test("the map and the countries answer each other", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, "/");
  const map = page.locator(".places .map"), rows = page.locator(".places-body li");
  await expect(map.locator(".map-home")).toHaveCount(8);
  await rows.filter({ hasText: "Italy" }).hover();
  await expect(map).toHaveAttribute("data-chosen", "Italy");
  await rows.filter({ hasText: "Spain" }).getByRole("link").focus();
  await expect(map).toHaveAttribute("data-chosen", "Spain");
  await rows.filter({ hasText: "Italy" }).getByRole("link").click();
  await expect(page).toHaveURL(/location=italy$/);
  await expect(page.locator(".listing .card")).toHaveCount(2);
});

test("on a phone the map follows the scroll and stays in view", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/");
  const map = page.locator(".places .map");
  for (const country of ["France", "Portugal"]) {
    await page.locator(".places-body li", { hasText: country }).evaluate((e) => { const b = e.getBoundingClientRect(); scrollBy({ top: b.top + b.height / 2 - innerHeight * 0.665, behavior: "instant" }); });
    await expect(map).toHaveAttribute("data-chosen", country);
    await expect(map).toBeInViewport({ ratio: 0.95 });
  }
});

test("on a phone the price and the way to ask stay in reach, then step aside", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/properties/villa-solenne");
  const bar = page.locator(".ask-bar");
  await expect(bar).toBeHidden();
  await page.locator("#about").scrollIntoViewIfNeeded();
  await expect(bar).toBeVisible();
  await expect(bar).toContainText("€18,500,000");
  await bar.getByRole("link", { name: "Ask about it" }).click();
  await expect(page.locator("#ask")).toBeInViewport();
  await expect(bar).toBeHidden();
});

test("the sundial tells the hour in Paris, by day and by night", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-06-21T10:00:00Z") });
  await page.goto(at("/about"));
  const dial = page.locator(".sundial");
  await expect(dial).toContainText("It is 12:00 in Paris");
  // Sunset in Paris on the longest day is close to 21:58.
  await expect(dial).toContainText(/sets at about 21:5\d/);
  await expect(dial.locator(".sundial-shadow")).toHaveCount(1);
  await page.clock.setSystemTime(new Date("2026-12-21T20:00:00Z"));
  await page.reload();
  await expect(dial).toContainText(/the sun is down. It rises at about 8:4\d/);
  await expect(dial.locator(".sundial-shadow")).toHaveCount(0);
});

test("the header leaves while reading down and returns on the way up", async ({ page }) => {
  await open(page, "/about");
  const header = page.locator(".header");
  await page.mouse.move(600, 400);
  await page.mouse.wheel(0, 900);
  await expect(header).toHaveAttribute("data-state", "away");
  await page.waitForTimeout(500);
  await page.mouse.wheel(0, -200);
  await expect(header).toHaveAttribute("data-state", "back");
  await expect(header).toBeInViewport({ ratio: 0.99 });
});

test("without motion nothing is animated and the light is already there", async ({ page }) => {
  const scripts: string[] = [];
  page.on("request", (r) => /gsap|ScrollTrigger/.test(r.url()) && scripts.push(r.url()));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  await page.waitForTimeout(1500);
  expect(scripts).toEqual([]);
  await expect(page.locator("[data-reveal]")).toHaveCount(0);
  await expect(page.locator(".plaster-night")).toHaveCSS("opacity", "0");
});

test("contact form validates every field, then can be used again", async ({ page }) => {
  await open(page, "/contact");
  const send = page.getByRole("button", { name: "Send message" });
  await send.click();
  for (const m of ["Enter your name.", "Enter your email address.", "Choose a subject.", "Write a message."])
    await expect(page.getByText(m, { exact: true })).toBeVisible();
  await expect(page.getByLabel("Name")).toBeFocused();
  await page.getByLabel("Name").fill("Ada");
  await page.getByLabel("Email address").fill("ada@");
  await send.click();
  await expect(page.getByText("Enter an address in the form")).toBeVisible();
  await page.getByLabel("Email address").fill("ada@example.com");
  await expect(page.getByLabel("Email address")).toHaveAttribute("aria-invalid", "false");
  await page.getByLabel("Subject").selectOption("Selling a home");
  await page.getByLabel("Message").fill("A house in the hills.");
  await send.click();
  await expect(page.getByText("was not sent or stored")).toBeVisible();
  await page.getByRole("button", { name: "Write another" }).click();
  await expect(send).toBeVisible();
});

test("the inquiry on a home already names it", async ({ page }) => {
  await open(page, "/properties/cobertura-tejo");
  await expect(page.getByLabel("Message")).toHaveValue(/Cobertura Tejo/);
  await page.getByLabel("Name").fill("Ada");
  await page.getByLabel("Email address").fill("ada@example.com");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("was not sent or stored")).toBeVisible();
});

test("pages are complete without JavaScript, and search still works", async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto(at("/properties"));
  await expect(page.locator(".listing .card")).toHaveCount(8);
  await page.goto(at("/"));
  await expect(page.locator("[data-reveal]")).toHaveCount(0);
  await page.getByRole("button", { name: "Search homes" }).click();
  await expect(page.locator(".listing .card")).toHaveCount(8);
});
