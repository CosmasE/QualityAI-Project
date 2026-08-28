const { faker } = require("@faker-js/faker");

function generateApplicant() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email({ provider: "example.com" }).toLowerCase(),
    phone: faker.phone.number(),
    jobKeyword: faker.helpers.arrayElement([
      "Software",
      "Engineer",
      "Quality",
      "Analyst",
    ]),
  };
}

module.exports = { generateApplicant };
