# QualityAI Project

Playwright smoke tests for the [QualityAI](https://www.quality-ai.com) public site. The suite uses the Page Object Model to check that the homepage loads, the Careers section is reachable, and a QA/Automation job search returns open vacancies.

What it does
Navigates to the site's homepage and verifies it loads correctly
Navigates to the Careers / Open Positions section
Searches for a QA/Automation vacancy and confirms results appear
Opens a job listing, clicks "Apply Now," and fills out the application form with realistic, randomly generated data — without submitting it

⚠️ The application form is intentionally never submitted. Submitting repeatedly could trigger the site's abuse/DDoS protection and would create real (fake) job applications. JobApplicationPage.js has no locator or method for the submit button by design.