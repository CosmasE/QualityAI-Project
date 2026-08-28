const { faker } = require("@faker-js/faker");

function generateApplicationData() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const email = faker.internet
    .email({ firstName, lastName, provider: "example.com" })
    .toLowerCase();
  const phone = faker.string.numeric({ length: 10, allowLeadingZeros: false });
  const password = `Qa${faker.string.alphanumeric(6)}1!`;

  return {
    firstName,
    lastName,
    email,
    phone,
    password,
    countryCode: "United States (+1)",
    country: "United States",
  };
}

module.exports = { generateApplicationData };
