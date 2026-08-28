class CareersPage {
  constructor(page) {
    this.page = page;
  }

  get heading() {
    return this.page.getByRole("heading", {
      name: "Innovative work, meaningful career paths.",
    });
  }

  get exploreJobsLink() {
    return this.page.getByRole("link", { name: "Explore jobs" });
  }

  get keywordSearch() {
    return this.page.getByRole("textbox", { name: "Search by Keyword" });
  }

  get searchJobsButton() {
    return this.page.getByRole("button", { name: "Search Jobs" });
  }

  get jobListings() {
    return this.page.locator('table a[href*="/job/"]');
  }

  get searchResultsHeading() {
    return this.page.getByRole("heading", { name: /Search results for/i });
  }

  async openJobSearch() {
    const popupPromise = this.page.waitForEvent("popup");
    await this.exploreJobsLink.click();
    this.page = await popupPromise;
    await this.keywordSearch.waitFor({ state: "visible" });
  }

  async search(keyword) {
    await this.keywordSearch.fill(keyword);
    await this.searchJobsButton.click();
    await this.page
      .getByRole("heading", {
        name: new RegExp(`Search results for "${keyword}"`, "i"),
      })
      .waitFor();
  }

  get qaAutomationJobLinks() {
    return this.page.getByRole("link", { name: /QA Automation/i });
  }

  async getJobCount() {
    await this.jobListings
      .first()
      .waitFor({ state: "visible", timeout: 15000 })
      .catch(() => {});
    return await this.jobListings.count();
  }

  async openQaAutomationJob() {
    const extraPagePromise = this.page
      .context()
      .waitForEvent("page", { timeout: 5000 })
      .catch(() => null);
    await this.qaAutomationJobLinks.first().click();
    const extraPage = await extraPagePromise;
    if (extraPage) {
      await extraPage.waitForURL(/\/job\//, { timeout: 10000 }).catch(() => {});
      if (/\/job\//.test(extraPage.url())) {
        this.page = extraPage;
      }
    }
    await this.page
      .getByRole("button", { name: /Apply now/i })
      .first()
      .waitFor({ state: "visible" });
  }
}

module.exports = CareersPage;
