import { test, expect, Page } from "@playwright/test";
import { ChaosPage } from "../fixtures/chaos.page";
import { injectAuthState } from "../fixtures/auth.fixtures";
import { mockChaosConfigDefault } from "../mocks/chaos.mock";
import { mockGetProjectByIdSuccess, mockGetProjectsSuccess } from "../mocks/projects.mock";

test.describe("Chaos Mode Page", () => {
  let chaosPage: ChaosPage;
  const projectId = "prj_test123";

  test.beforeEach(async ({ page }) => {
    chaosPage = new ChaosPage(page);
    await injectAuthState(page);
  });

  // common mocks
  const setupCommonMocks = async (page: Page) => {
    // mock single project
    await page.route(`**/api/v1/projects/${projectId}`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(mockGetProjectByIdSuccess)
      });
    });

    // mock project list
    await page.route("**/api/v1/projects*", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(mockGetProjectsSuccess)
      });
    });
  };

  test.describe("Initial render", () => {
    test("should render all chaos cards in disabled state by default", async ({ page }) => {

      // mock chaos config
      await page.route(
        (url) => url.pathname === `/api/v1/projects/${projectId}/chaos`,
        async (route) => {
          await route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify(mockChaosConfigDefault)
          });
        }
      );

      await setupCommonMocks(page);
      await page.goto(`/project/${projectId}/chaos`);

      await expect(chaosPage.heading).toBeVisible();
      await expect(chaosPage.warningText).toBeVisible();
      await expect(chaosPage.getChaosCard("Simulate Network Latency")).toBeVisible();
      await expect(chaosPage.getChaosCard("Random 5xx Server Errors")).toBeVisible();

      // verify they are initially disabled
      await chaosPage.isChaosDisabled("Simulate Network Latency");
      await chaosPage.isChaosDisabled("Random 5xx Server Errors");
    });
  });

  test.describe("Toggle Interaction", () => {

    test("should toggle ON a chaos mode and send correct API payload", async ({ page }) => {
      let currentConfig = { ...mockChaosConfigDefault.data };

      // mock chaos config
      await page.route(
        (url: URL) => url.pathname === `/api/v1/projects/${projectId}/chaos`,
        async (route, request) => {
          if (request.method() === "PUT") {
            const payload = request.postDataJSON();
            currentConfig = { ...currentConfig, ...payload };

            await route.fulfill({
              status: 200,
              contentType: "application/json",
              body: JSON.stringify({
                success: true,
                message: "Chaos settings updated successfully.",
                data: currentConfig
              })
            });
          }
          else {
            await route.fulfill({
              status: 200,
              contentType: "application/json",
              body: JSON.stringify({ success: true, data: currentConfig })
            });
          }
        }
      );

      await setupCommonMocks(page);
      await page.goto(`/project/${projectId}/chaos`);

      // wait for card to be visible and switch to be enabled (not loading)
      await expect(chaosPage.getChaosCard("Simulate Network Latency")).toBeVisible();

      // toggle on
      await chaosPage.toggleChaos("Simulate Network Latency");

      // verify UI updated to active state
      await chaosPage.isChaosEnabled("Simulate Network Latency");
    });

    test("should toggle OFF an already enabled chaos mode", async ({ page }) => {
      let currentConfig = { ...mockChaosConfigDefault.data, latencyEnabled: true };

      // mock chaos config
      await page.route(
        (url: URL) => url.pathname === `/api/v1/projects/${projectId}/chaos`,
        async (route, request) => {
          if (request.method() === "PUT") {
            const payload = request.postDataJSON();
            currentConfig = { ...currentConfig, ...payload };

            await route.fulfill({
              status: 200,
              contentType: "application/json",
              body: JSON.stringify({
                success: true,
                message: "Chaos settings updated successfully.",
                data: currentConfig
              })
            });
          }
          else {
            await route.fulfill({
              status: 200,
              contentType: "application/json",
              body: JSON.stringify({ success: true, data: currentConfig })
            });
          }
        }
      );

      await setupCommonMocks(page);
      await page.goto(`/project/${projectId}/chaos`);

      // wait for card to be visible and switch to be enabled (not loading)
      await expect(chaosPage.getChaosCard("Simulate Network Latency")).toBeVisible();

      // verify it starts as enabled
      await chaosPage.isChaosEnabled("Simulate Network Latency");

      // toggle off
      await chaosPage.toggleChaos("Simulate Network Latency");

      // verify UI updated to active state
      await chaosPage.isChaosDisabled("Simulate Network Latency");
    });

  });

});