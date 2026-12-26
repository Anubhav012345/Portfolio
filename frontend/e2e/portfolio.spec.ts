import { test, expect } from "@playwright/test";

test.describe("Portfolio", () => {
  test("loads and shows required sections with working navigation", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(String(err)));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Anubhav Srivastava" })).toBeVisible();
    for (const title of [
      "How I work",
      "Experience",
      "Education",
      "Projects",
      "Technical Skills",
      "Achievements & Certifications",
      "Contact",
    ]) {
      await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    }

    await expect(page.getByText("OTTOCLICK Products & Services Pvt. Ltd.")).toBeVisible();
    await expect(page.getByText("Pranveer Singh Institute of Technology")).toBeVisible();
    await expect(page.getByText("82% | CBSE Board")).toBeVisible();
    await expect(page.getByText("81.16% | CBSE Board")).toBeVisible();
    await expect(page.getByText("Breathe ESG - Emissions Data Platform")).toBeVisible();
    await expect(page.getByRole("heading", { name: "More repositories" })).toHaveCount(0);
    await expect(page.getByText("Leetcode-")).toBeVisible();
    await expect(page.getByText("URL-Shortner")).toBeVisible();
    await expect(page.getByText("Unify")).toBeVisible();
    await expect(page.getByText("Stone_Paper_Game")).toBeVisible();
    await expect(page.getByText(/420\+ folders/)).toBeVisible();
    await expect(page.getByText("JTG_Frontend_Assessment")).toHaveCount(0);
    await expect(page.getByText("Team-Task-Manager-UI")).toHaveCount(0);
    await expect(page.getByText("Anubhav012345", { exact: true })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "View code" })).toHaveCount(10);
    await expect(page.getByRole("link", { name: "Live demo" })).toHaveCount(3);

    await page.getByRole("link", { name: "Projects" }).first().click();
    await expect(page).toHaveURL(/#projects/);

    await expect(page.getByRole("link", { name: "View Resume" })).toHaveAttribute(
      "href",
      "/Anubhav_Srivastva_Resume.pdf",
    );
    await expect(page.getByRole("link", { name: "LeetCode Profile" }).first()).toHaveAttribute(
      "href",
      "https://leetcode.com/u/Anubhav_Srivastava13/",
    );
    await expect(page.getByRole("link", { name: "HackerRank Profile" }).first()).toHaveAttribute(
      "href",
      "https://www.hackerrank.com/profile/Anubhav_2004",
    );
    await expect(page.getByRole("link", { name: "Send an email" })).toHaveAttribute(
      "href",
      "mailto:anubhavsrivastava1302@gmail.com",
    );

    const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    expect(noOverflow).toBe(true);
    expect(errors).toEqual([]);
  });

  test("uses the grey-aligned theme with a dark grey gradient landing page", async ({ page }) => {
    await page.goto("/");
    const colors = await page.evaluate(() => {
      const s = getComputedStyle(document.documentElement);
      return {
        accent: s.getPropertyValue("--accent").trim(),
        primary: s.getPropertyValue("--primary").trim(),
        secondary: s.getPropertyValue("--secondary").trim(),
        slate: s.getPropertyValue("--slate").trim(),
        muted: s.getPropertyValue("--muted").trim(),
      };
    });
    expect(colors).toEqual({
      accent: "#ecad0a",
      primary: "#209dd7",
      secondary: "#753991",
      slate: "#2f343d",
      muted: "#888",
    });
    const heroImage = await page.locator("#about").evaluate((el) => getComputedStyle(el).backgroundImage);
    expect(heroImage).toContain("linear-gradient");
    expect(heroImage).toContain("rgb(36, 40, 47)");
    expect(heroImage).toContain("rgb(74, 82, 94)");
    await expect(page.locator("#education")).toHaveCSS("background-color", "rgb(234, 237, 241)");
    await expect(page.locator("#projects")).toHaveCSS("background-color", "rgb(246, 247, 249)");
  });

  test("serves the actual resume PDF", async ({ request }) => {
    const response = await request.get("/Anubhav_Srivastva_Resume.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    const body = await response.body();
    expect(body.subarray(0, 4).toString()).toBe("%PDF");
  });

  test("mobile menu opens and navigates without overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Toggle menu" });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.getByRole("navigation")).toBeVisible();
    await page.getByRole("navigation").getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/#contact/);
    const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    expect(noOverflow).toBe(true);
  });
});
