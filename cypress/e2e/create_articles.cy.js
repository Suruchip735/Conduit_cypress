import { faker } from "@faker-js/faker";
describe("Automation scripts for cypress", () => {
  const selectors = {
    homePageUrl: "https://conduit.bondaracademy.com/",
    signInUrl: '[routerlink="/login"]',
    emailInput: '[placeholder="Email"]',
    passwdInput: '[placeholder="Password"]',
  };
  it("Script for adding new articles", () => {
    cy.loginToApp();

    // Click on new article url
    cy.contains("New Article").click();

    // Generating article title
    const articleTitle = faker.lorem.sentence();

    // Generating about article sentence

    const articleAbout = `This article is about: ${faker.lorem.sentence()}`;

    // Generating article body
    const articleBody = faker.lorem.paragraph(6, "\n\n");

    //Generating hash tags
    const tags = [
      `#${faker.commerce.productAdjective()}`,
      `#${faker.commerce.productMaterial()}`,
      `#${faker.hacker.noun()}`,
      `#${faker.hacker.verb()}`,
    ];

    // Type title
    cy.get('[placeholder="Article Title"]').type(articleTitle);

    // Type article about
    cy.get('[formcontrolname="description"]').type(articleAbout);

    // Type article body
    cy.get('[formcontrolname="body"]').type(articleBody);

    //Type hash tags in placeholder
    cy.get('[placeholder="Enter tags"]').type(tags.join(" "));

    // Click on "Publish article button"
    cy.get(".btn").click();

    // Validate if the article is published or not
    cy.get(".container h1", { timeout: 5000 })
      .invoke("text")
      .then((actualText) => {
        if (actualText.includes(articleTitle)) {
          cy.log("Article is published");
        } else {
          cy.log("Article not printed");
        }
      });
  });
});
