import { expect, test, type Page } from "@playwright/test";

import { MOCK_EXPLANATION, anthropicSse } from "./fixtures/anthropic";

/** Every provider endpoint is intercepted: tests must never reach a real AI service. */
async function mockProviders(page: Page) {
  const calls: { url: string; body: string }[] = [];
  await page.route(
    /https:\/\/(api\.anthropic\.com|api\.openai\.com|generativelanguage\.googleapis\.com|openrouter\.ai)\/.*/,
    async (route) => {
      calls.push({ url: route.request().url(), body: route.request().postData() ?? "" });
      if (route.request().method() === "GET") {
        return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
      }
      return route.fulfill({
        status: 200,
        headers: { "content-type": "text/event-stream" },
        body: anthropicSse(MOCK_EXPLANATION),
      });
    },
  );
  return calls;
}

/** Accepts the one-time clinician attestation before any page script runs. */
async function attest(page: Page) {
  await page.addInitScript(() => localStorage.setItem("antidotelens.attest.v1", "yes"));
}

test("first visit asks for the clinician attestation", async ({ page }) => {
  await page.goto("/");
  const dialog = page.getByTestId("attestation");
  await expect(dialog).toBeVisible();
  await expect(page.getByTestId("attest-accept")).toBeDisabled();
  await page.getByTestId("attest-check").check();
  await page.getByTestId("attest-accept").click();
  await expect(dialog).toHaveCount(0);
  await page.reload();
  await expect(page.getByTestId("attestation")).toHaveCount(0);
});

test("home shows the poison center banner, hero and branding", async ({ page }) => {
  await attest(page);
  await page.goto("/");
  const banner = page.getByTestId("poison-banner");
  await expect(banner).toContainText("1-800-222-1222");
  await expect(banner.getByRole("link", { name: /Call your Poison Center/ })).toHaveAttribute(
    "href",
    "tel:+18002221222",
  );
  await expect(banner).toContainText("Consult a medical toxicologist");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Suspected poisoning");
  await expect(page.getByRole("link", { name: /Support/ }).first()).toBeVisible();
  await expect(page.getByText("Developed by")).toContainText("Dr. Nilesh Panchal");
});

test("example case -> ranked result with citations -> copy as note", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const calls = await mockProviders(page);
  await attest(page);
  await page.goto("/assess");
  await page.getByTestId("sample-opioid").click();

  const top = page.getByTestId("ranking").locator("li").first();
  await expect(top).toContainText("Opioid");
  await expect(top).toContainText("Strong match");
  await top.getByRole("button").first().click();
  await expect(top.getByTestId("citations")).toContainText("CHEMM Toxidrome Card: Opioid");
  await expect(page.getByTestId("antidote-suggestions")).toContainText("Naloxone");
  await expect(page.getByTestId("verified-stamp")).toContainText("Rules data verified on");
  await expect(page.getByTestId("poison-banner")).toBeVisible();

  await page.getByTestId("copy-note").click();
  await expect(page.getByTestId("copy-note")).toContainText("Copied");
  const note = await page.evaluate(() => navigator.clipboard.readText());
  expect(note).toContain("1. Opioid: Strong match");
  expect(note).toContain("Sources:");
  expect(note).toContain("https://");
  expect(note).toContain("1-800-222-1222");
  // The deterministic result never touched the network.
  expect(calls).toEqual([]);
});

test("entering findings by hand updates the ranking instantly", async ({ page }) => {
  await attest(page);
  await page.goto("/assess");
  await page.getByTestId("exam-skin").getByRole("radio", { name: "Dry" }).click();
  await page.getByTestId("exam-pupils").getByRole("radio", { name: "Mydriasis" }).click();
  await page.getByTestId("hr").fill("140");
  await page.getByTestId("finding-urinaryRetention").click();
  await expect(page.getByTestId("ranking").locator("li").first()).toContainText("Anticholinergic");
});

test("serotonin example meets the Hunter criteria", async ({ page }) => {
  await attest(page);
  await page.goto("/assess");
  await page.getByTestId("sample-serotonin").click();
  await expect(page.getByTestId("hunter")).toContainText("Criteria met");
});

test("antidote card quotes the label with section and set ID", async ({ page }) => {
  await attest(page);
  await page.goto("/antidotes#naloxone");
  const card = page.getByTestId("antidote-naloxone");
  await expect(card.getByTestId("label-quote")).toContainText("0.4 mg to 2 mg");
  await expect(card).toContainText("SPL set ID 8535cc84-ad4a-4d67-8480-fb5a2e3406f8");
  const octreotide = page.getByTestId("antidote-octreotide");
  await expect(octreotide).toContainText("Off-label, guideline-supported");
  await expect(octreotide.getByTestId("no-dose").first()).toContainText(
    "See label / consult poison center",
  );
});

test("acetaminophen nomogram refuses an unknown ingestion time", async ({ page }) => {
  await attest(page);
  await page.goto("/calculators");
  await page.getByTestId("apap-hours").fill("8");
  await page.getByTestId("apap-level").fill("100");
  await expect(page.getByTestId("apap-result")).toContainText("At or above the treatment line");
  await page.getByTestId("apap-timeUnknown").click();
  await expect(page.getByTestId("apap-result")).toContainText("The nomogram does not apply");
});

test("settings model picker is a real select with a custom option", async ({ page }) => {
  await attest(page);
  await page.goto("/settings");
  const select = page.getByLabel("Model", { exact: true });
  await expect(select).toHaveValue("claude-opus-5-5");
  await expect(select.locator("option")).toContainText(["claude-sonnet-5-5", "Custom model…"]);
  await select.selectOption({ label: "Custom model…" });
  await expect(page.getByLabel("Custom model ID")).toBeVisible();
});

test("theme toggle cycles system, light and dark", async ({ page }) => {
  await attest(page);
  await page.goto("/");
  const toggle = page.getByTestId("theme-toggle");
  await expect(toggle).toHaveAttribute("data-mode", "system");
  await toggle.click();
  await expect(toggle).toHaveAttribute("data-mode", "light");
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await toggle.click();
  await expect(toggle).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("without a key the explanation card points to Settings; with a mocked key it explains", async ({
  page,
}) => {
  const calls = await mockProviders(page);
  await attest(page);
  await page.goto("/assess");
  await page.getByTestId("sample-opioid").click();
  await expect(page.getByTestId("key-needed")).toBeVisible();

  await page.goto("/settings");
  await page.getByLabel(/Anthropic API key/).fill("sk-ant-e2e-not-a-real-key");
  await page.getByRole("button", { name: "Save key" }).click();
  await expect(page.getByText("saved, encrypted")).toBeVisible();

  await page.getByRole("link", { name: "Assess" }).first().click();
  await page.getByTestId("sample-opioid").click();
  await page.getByTestId("explain-run").click();
  const out = page.getByTestId("explain-output");
  await expect(out).toBeVisible({ timeout: 15_000 });
  await expect(out.getByRole("heading", { name: "What would discriminate" })).toBeVisible();
  expect(await out.innerText()).not.toMatch(/##|\*\*/);
  // Only the structured case and rule results were sent.
  const sent = calls.find((c) => c.body.includes("<case>"));
  expect(sent?.body).toContain('\\"id\\":\\"opioid\\"');
  // The ranking is unchanged by the explanation.
  await expect(page.getByTestId("ranking").locator("li").first()).toContainText("Opioid");
});

for (const path of ["/", "/assess", "/calculators", "/antidotes", "/coverage", "/settings"]) {
  test(`no horizontal scroll at 320px on ${path}`, async ({ page }) => {
    await attest(page);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(path);
    if (path === "/assess") await page.getByTestId("sample-toxic-alcohol").click();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

/** True when the typed value fits inside the input's content box (nothing clipped). */
function valueFits(el: HTMLInputElement) {
  const cs = getComputedStyle(el);
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return false;
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const room = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  return el.scrollWidth <= el.clientWidth && ctx.measureText(el.value).width <= room;
}

for (const width of [320, 390, 768, 1024, 1280]) {
  test(`3-digit blood pressure values are fully visible at ${width}px`, async ({ page }) => {
    await attest(page);
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/assess");
    for (const [id, value] of [
      ["sbp", "188"],
      ["dbp", "124"],
    ] as const) {
      const input = page.getByTestId(id);
      await input.fill(value);
      expect(await input.evaluate(valueFits), `${id} at ${width}px`).toBe(true);
    }
    // Control: the same check does catch a clipped value.
    const clipped = await page.getByTestId("sbp").evaluate((el: HTMLInputElement, fits) => {
      el.style.width = "28px";
      el.style.minWidth = "0";
      return new Function("el", `return (${fits})(el)`)(el) as boolean;
    }, valueFits.toString());
    expect(clipped).toBe(false);
  });
}

test("unknown routes show the 404 page", async ({ page }) => {
  await attest(page);
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Page not found");
});
