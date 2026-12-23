import { Page, Locator, expect } from "@playwright/test";

export class OverviewPage {
  readonly page: Page;

  // Stats Cards Selectors
  readonly overviewCards: Locator;

  // Env Snippet Selectors
  readonly envSnippetBox: Locator;
  readonly codeText: Locator;
  readonly copyButton: Locator;

  // Recent Activity Selectors
  readonly activityHeader: Locator;
  readonly activityItems: Locator;
  readonly emptyActivityMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Stats Cards
    this.overviewCards = page.locator(".overview-card");

    // Env Snippet
    this.envSnippetBox = page.locator(".env-snippet-box");
    this.codeText = page.locator('.env-snippet-box .code-text');
    this.copyButton = page.locator('.env-snippet-box .copy-btn');

    // Recent Activity
    this.activityHeader = page.getByRole("heading", { name: "Recent Activity" });
    this.activityItems = page.locator(".activity-item");
    this.emptyActivityMessage = page.getByText("No requests recorded in the last 24 hours.");
  }

  // Helper methods

  // Gets a specific stat card (e.g., "Requests Today")
  getStatCard(title: string): Locator {
    return this.overviewCards.filter({
      has: this.page.locator(".card-title", { hasText: title })
    });
  }

  // Returns the text value of a specific stat card (e.g., "4,289")
  async getStatValue(title: string): Promise<string> {
    return await this.getStatCard(title).locator(".card-value").textContent() || "";
  }

  // Checks if a specific stat card is visible
  async isStatVisible(title: string) {
    await expect(this.getStatCard(title)).toBeVisible();
  }

  // Clicks the copy button in the Env Snippet
  async clickCopyButton() {
    await this.copyButton.click();
  }

  // Checks if the copy button shows "Copied!" feedback
  async isCopyFeedbackVisible() {
    await expect(this.copyButton.locator(".btn-text")).toHaveText("Copied!");
  }

}