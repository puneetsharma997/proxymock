import { Page, Locator, expect } from "@playwright/test";

export class ProjectsPage {
  readonly page: Page;

  // Main Page Selectors
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly searchBar: Locator;
  readonly emptyStateText: Locator;
  readonly errorMessage: Locator;
  readonly projectCards: Locator;

  // New Project Modal Selectors
  readonly modal: Locator;
  readonly modalNameInput: Locator;
  readonly modalDescInput: Locator;
  readonly modalCreateButton: Locator;
  readonly modalCancelButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Main Page Elements
    this.heading = page.getByRole("heading", { name: "Your Projects" });
    this.createButton = page.getByRole("button", { name: "Create New Project" });
    this.searchBar = page.getByPlaceholder("Search projects by name...");
    this.emptyStateText = page.getByText("You don't have any projects.");
    this.errorMessage = page.getByText("Failed to load projects. Please try again later.");
    this.projectCards = page.locator(".project-card");

    // Modal Elements
    this.modal = page.locator(".new-project-modal");
    this.modalNameInput = page.getByPlaceholder("e.g., E-commerce App, Food Delivery API");
    this.modalDescInput = page.getByPlaceholder("What is this project about?");
    this.modalCreateButton = page.locator(".create-btn");
    this.modalCancelButton = page.locator(".cancel-btn");
  }

  // Actions
  async goTo() {
    await this.page.goto("/projects");
  }

  async clickCreateButton() {
    await this.createButton.click();
  }

  async fillNewProjectForm(name: string, description: string) {
    await this.modalNameInput.fill(name);
    await this.modalDescInput.fill(description);
  }

  async clickModalCreateButton() {
    await this.modalCreateButton.click();
  }

  async clickModalCancelButton() {
    await this.modalCancelButton.click();
  }

  async closeModal() {
    await this.modalCancelButton.click();
  }

  getProjectCardByName(name: string): Locator {
    // Finds the .project-card that contains the specific project name
    return this.page.locator(".project-card").filter({
      has: this.page.locator(".project-title", { hasText: name })
    });
  }

  async isProjectVisible(name: string) {
    await expect(this.getProjectCardByName(name)).toBeVisible();
  }
}