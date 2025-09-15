import { faker } from "@faker-js/faker";

describe("Automation scripts for Conduit Application ", () => {
  const selectors = {
    homePageUrl: "https://conduit.bondaracademy.com/",
    signInUrl: '[routerlink="/login"]',
    emailInput: '[placeholder="Email"]',
    passwdInput: '[placeholder="Password"]',
  };
  it("Automation script for login", () => {
    // Visit home page
    cy.visit(selectors.homePageUrl);

    // Click on Sign in
    cy.get().click(selectors.signInUrl);

    // Type email
    cy.get(selectors.emailInput).type("ruchip.qa74128@gmail.com");

    // Type password
    cy.get(selectors.passwdInput).type(".Ruchi@123");

    // Click on Sign In
    cy.get("Button").contains("Sign in").click();
  }),
    it.only("Negative testing for login", () => {
      // Visit home page
      cy.visit(selectors.homePageUrl);

      // Click on sign in url
      cy.get(selectors.signInUrl).click();

      // Type email
      cy.get(selectors.emailInput).type("ruchi@gmail.com");

      // Type password
      cy.get(selectors.passwdInput).type("Ruchi@234234281");

      // Click on Sign in button
      cy.get("Button").contains("Sign in").click();

      // Check if validation message is displayed
      cy.get("body").then(($body) => {
        if (
          $body.find(".error-messages > li").length > 0 &&
          $body.find(".error-messages > li").is(":visible")
        ) {
          cy.log("Error message is displayed");
        } else {
          cy.log("Error message is not displayed.");
        }
      });
    });
});
