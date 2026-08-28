const { test, expect } = require("@playwright/test");
const HomePage = require("../page_objects/HomePage");
const CareersPage = require("../page_objects/CareersPage");

test.describe("QualityAI careers smoke", () => {
  test("homepage, careers, and QA Automation job search", async ({ page }) => {
    const home = new HomePage(page);
    const careers = new CareersPage(page);

    await home.goto();
    await expect(page).toHaveURL(/quality-ai\.com\/?$/);
    await expect(page).toHaveTitle(/QualityAI/);

    await home.goToCareers();
    await expect(page).toHaveURL(/\/careers\/?$/);
    await expect(careers.heading).toBeVisible();

    await careers.openJobSearch();
    await careers.search("QA Automation");
    expect(await careers.getJobCount()).toBeGreaterThan(0);
  });
});
