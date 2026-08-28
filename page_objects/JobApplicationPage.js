class JobApplicationPage {
  constructor(page) {
    this.page = page;
  }

  get applyNowButton() {
    return this.page.getByRole("button", { name: /Apply now/i }).first();
  }

  get applyNowMenuItem() {
    return this.page
      .getByRole("menuitem", { name: "Apply Now" })
      .filter({ hasNotText: "LinkedIn" })
      .first();
  }

  get createAccountLink() {
    return this.page.getByRole("link", { name: "Create an account" });
  }

  get heading() {
    return this.page.getByRole("heading", {
      name: "Career Opportunities: Create an Account",
    });
  }

  get email() {
    return this.page.locator("#fbclc_userName");
  }

  get retypeEmail() {
    return this.page.locator("#fbclc_emailConf");
  }

  get password() {
    return this.page.getByRole("textbox", {
      name: "Choose Password: *",
      exact: true,
    });
  }

  get retypePassword() {
    return this.page.getByRole("textbox", {
      name: "Retype Password: *",
      exact: true,
    });
  }

  get firstName() {
    return this.page.getByRole("textbox", {
      name: "First Name: *",
      exact: true,
    });
  }

  get lastName() {
    return this.page.getByRole("textbox", {
      name: "Last Name: *",
      exact: true,
    });
  }

  get countryCode() {
    return this.page.getByRole("combobox", { name: "Country/Region Code:*" });
  }

  get phone() {
    return this.page.getByRole("textbox", { name: "Phone Number:*" });
  }

  get countryOfResidence() {
    return this.page.getByRole("combobox", {
      name: "Country/Region of Residence",
    });
  }

  async openApplicationForm() {
    await this.applyNowButton.click();
    const popupPromise = this.page
      .waitForEvent("popup", { timeout: 20000 })
      .catch(() => null);
    await this.applyNowMenuItem.click({ force: true });
    const popup = await popupPromise;
    if (popup) {
      this.page = popup;
      await this.page.waitForLoadState("domcontentloaded");
    }

    const portal = await this.findPortalPage();
    if (portal) {
      this.page = portal;
    }

    if (await this.createAccountLink.isVisible().catch(() => false)) {
      await this.createAccountLink.click();
    }
    await this.firstName.waitFor({ state: "visible", timeout: 20000 });
  }

  async findPortalPage() {
    const deadline = Date.now() + 20000;
    while (Date.now() < deadline) {
      const match = this.page
        .context()
        .pages()
        .find((p) => /sapsf\.com|career44/.test(p.url()));
      if (match) {
        await match.waitForLoadState("domcontentloaded");
        return match;
      }
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
    return null;
  }

  async fillApplicationForm(data) {
    await this.email.fill(data.email);
    await this.retypeEmail.fill(data.email);
    await this.password.fill(data.password);
    await this.retypePassword.fill(data.password);
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.countryCode.selectOption({ label: data.countryCode });
    await this.phone.fill(data.phone);
    await this.countryOfResidence.selectOption({ label: data.country });
  }
}

module.exports = JobApplicationPage;
