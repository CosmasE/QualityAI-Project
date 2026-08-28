class HomePage {
  constructor(page) {
    this.page = page;
    this.acceptCookiesButton = page.getByRole("button", { name: "Accept" });
    this.heroHeading = page.getByRole("heading", {
      name: /SIMPLIFYING THE FUTURE WITH AI ENGINEERING/i,
    });
    this.careersLink = page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Careers", exact: true });
    this.exploreOpportunitiesLink = page.getByRole("link", {
      name: "explore opportunities",
    });
  }

  async goto() {
    await this.page.goto("/");
    await this.acceptCookiesIfShown();
  }

  async acceptCookiesIfShown() {
    if (await this.acceptCookiesButton.isVisible().catch(() => false)) {
      await this.acceptCookiesButton.click();
    }
  }

  async goToCareers() {
    await this.careersLink.click();
  }
}

module.exports = HomePage;
