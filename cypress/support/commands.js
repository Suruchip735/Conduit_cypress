// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add("loginToApp", () => {
  // Visit home page
  cy.visit("/");

  // Click on login URL
  cy.get('[routerlink="/login"]').click();
  // Type username in field
  cy.get('[placeholder="Email"]').type("ruchip.qa74128@gmail.com");

  // Type password in field
  cy.get('[placeholder="Password"]').type(".Ruchi@123");

  // Click on Sign in button
  cy.contains("button", "Sign in").click();
});
