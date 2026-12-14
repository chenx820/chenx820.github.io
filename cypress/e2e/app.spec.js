/// <reference types="Cypress" />
describe("App", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("switches themes", () => {
    cy.get("header button[aria-pressed]").then(($toggle) => {
      const initial = $toggle.attr("aria-pressed");
      cy.wrap($toggle)
        .click()
        .should("not.have.attr", "aria-pressed", initial)
        .click()
        .should("have.attr", "aria-pressed", initial);
    });
  });

  it("shows selected publications and expands the news", () => {
    cy.get("#news-list li").should("have.length", 3);
    cy.get('button[aria-controls="news-list"]').click();
    cy.get("#news-list li").should("have.length.greaterThan", 3);
    cy.get('h3 a[href="/publications/#bridge"]').click();
    cy.get("#bridge").should("be.visible");
  });

  it("navigates to current and past research on mobile", () => {
    cy.viewport(390, 844);
    cy.get('button[aria-controls="main-nav"]').click();
    cy.get('#main-nav a[href="/research/"]').click();
    cy.get('#atoms a[href="/publications/#zap"]').should("exist");
    cy.get('#dots a[href$=".pdf"]').should("have.length", 2);
    cy.get('#ions a[href$=".pdf"]').should("have.length", 1);
  });

  it("should navigate to notes", () => {
    cy.get('a[href="/notes/"]').filter(":visible").first().click();
    cy.get('input[type="search"]').should("be.visible");
    cy.contains(/Random note/i).should("not.exist");

    cy.get("article h2 a")
      .first()
      .then(($link) => {
        const title = $link.text();
        cy.wrap($link).click();
        cy.get("h1").should("have.text", title);
        cy.contains(/Random note/i).should("not.exist");
        cy.get(
          'a[href*="github.com/chenx820/chenx820.github.io/tree/main/content/notes/"]',
        ).should("exist");
      });
  });
});
