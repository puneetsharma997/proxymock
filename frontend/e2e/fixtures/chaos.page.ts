import { Page, Locator, expect } from "@playwright/test";

export class ChaosPage {
  readonly page: Page;

  readonly heading: Locator;
  readonly warningText: Locator;
  readonly chaosCards: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole("heading", { name: "Chaos Mode" });
    this.warningText = page.getByText(/These settings apply globally to all endpoints/i);
    this.chaosCards = page.locator(".chaos-card");
  }

  // Helper methods

  // Gets a specific chaos card by its title (e.g., "Simulate Network Latency")
  getChaosCard(title: string): Locator {
    return this.page.locator(".chaos-card").filter({
      has: this.page.locator("h3", { hasText: title })
    });
  }

  // Gets the Ant Design Switch for a specific chaos card
  getChaosSwitch(title: string): Locator {
    return this.getChaosCard(title).locator(".custom-chaos-switch");
  }

  // Checks if a specific chaos mode is currently ENABLED (has "active" class)
  async isChaosEnabled(title: string) {
    await expect(this.getChaosCard(title)).toHaveClass(/.*\bactive\b.*/);
  }

  // Checks if a specific chaos mode is currently DISABLED (does not have "active" class)
  async isChaosDisabled(title: string) {
    await expect(this.getChaosCard(title)).not.toHaveClass(/.*\bactive\b.*/);
  }

  // Clicks the switch to toggle a specific chaos mode
  async toggleChaos(title: string) {
    await this.getChaosSwitch(title).click({ force: true });
  }
}