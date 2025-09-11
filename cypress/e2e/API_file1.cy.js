describe("template spec", () => {
  it("passes", () => {
    // Calling custom command for login
    cy.loginToApp();

    cy.intercept("GET", "https://conduit-api.bondaracademy.com/api/tags", {
      fixture: "tags.json",
    });
  });

  it.only("modify api response", () => {
    cy.intercept("GET", "**/articles*", (req) => {
      req.continue((res) => {
        res.body.articles[0].favoritesCount = 7500;
        res.send(res.body);
      });
    });
    cy.loginToApp();
    cy.get("app-favorite-button").first().should("contain.text", "7500");
  });
});
