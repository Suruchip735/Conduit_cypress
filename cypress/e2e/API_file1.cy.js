describe("template spec", () => {
  it("passes", () => {
    // Calling custom command for login
    cy.loginToApp();

    cy.intercept("GET", "https://conduit-api.bondaracademy.com/api/tags", {
      fixture: "tags.json",
    });
  });

  it("modify api response", () => {
    cy.intercept("GET", "**/articles*", (req) => {
      req.continue((res) => {
        res.body.articles[0].favoritesCount = 7500;
        res.send(res.body);
      });
    });
    cy.loginToApp();
    cy.get("app-favorite-button").first().should("contain.text", "7500");
  });

  it.only("waiting for apis", () => {
    cy.intercept("GET", "**/articles*").as("artcileApiCall");
    cy.loginToApp();
    cy.wait("@artcileApiCall").then((apiArticleObject) => {
      expect(apiArticleObject.response.body.articles[0].title).to.contain(
        "Bondar Academy"
      );
    });
    cy.get("app-article-list")
      .invoke("text")
      .then((allArticleTexts) => {
        expect(allArticleTexts).to.contain("Bondar Academy");
      });
  });
});

// .Ruchi@1711
// Passwd: .Ruchi@1711
