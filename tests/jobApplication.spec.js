const { test, expect } = require("@playwright/test");
const HomePage = require("../page_objects/HomePage");
const CareersPage = require("../page_objects/CareersPage");
const JobApplicationPage = require("../page_objects/JobApplicationPage");
const { generateApplicationData } = require("../utils/testDataGenerator");

test.describe("QualityAI job application form", () => {
  test("fills a QA Automation application without sending it", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const home = new HomePage(page);
    const careers = new CareersPage(page);
    const data = generateApplicationData();

    await home.goto();
    await home.goToCareers();
    await careers.openJobSearch();
    await careers.search("QA Automation");
    await careers.openQaAutomationJob();

    const application = new JobApplicationPage(careers.page);
    await application.openApplicationForm();
    await application.fillApplicationForm(data);

    await expect(application.firstName).toHaveValue(data.firstName);
    await expect(application.lastName).toHaveValue(data.lastName);
    await expect(application.email).toHaveValue(data.email);
    await expect(application.retypeEmail).toHaveValue(data.email);
    await expect(application.phone).toHaveValue(data.phone);
  });
});
