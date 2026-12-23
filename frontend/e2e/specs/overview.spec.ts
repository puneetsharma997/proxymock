import { test, expect, Page } from "@playwright/test";
import { OverviewPage } from "../fixtures/overview.page";
import { ProjectsPage } from "../fixtures/projects.page";
import { injectAuthState } from "../fixtures/auth.fixtures";
import { mockGetProjectByIdSuccess, mockGetProjectsSuccess } from "../mocks/projects.mock";
import { mockStatsNoActivity, mockStatsSuccess } from "../mocks/stats.mock";
import { mockGetRecentLogsEmpty, mockGetRecentLogsSuccess } from "../mocks/logs.mock";

test.describe("Overview Page", () => {
  let overviewPage: OverviewPage;
  let projectsPage: ProjectsPage;

  test.beforeEach(async ({ page }) => {
    overviewPage = new OverviewPage(page);
    projectsPage = new ProjectsPage(page);
    await injectAuthState(page);
  });

  // helper function
  const navigateToOverview = async (page: Page) => {
    const targetProjectId = mockGetProjectsSuccess.data[0].projectId;

    // mock single project
    await page.route(`**/api/v1/projects/${targetProjectId}`, route => {
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(mockGetProjectByIdSuccess)
      });
    });

    // mock project list
    await page.route("**/api/v1/projects*", route => {
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(mockGetProjectsSuccess)
      });
    });

    await projectsPage.goTo();
    await projectsPage.projectCards.first().click();
    await expect(page).toHaveURL(/.*\/overview/);
  };

  test.describe("Stats Cards", () => {
    test("should render stats cards with correct data", async ({ page }) => {
      await page.route("**/api/v1/projects/*/stats", route => {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockStatsSuccess)
        });
      });

      await navigateToOverview(page);
      await overviewPage.isStatVisible("Requests Today");
      await overviewPage.isStatVisible("Active Endpoints");
      await overviewPage.isStatVisible("Error Rate");

      expect(await overviewPage.getStatValue("Requests Today")).toBe("4,289");
      expect(await overviewPage.getStatValue("Active Endpoints")).toBe("12");
      expect(await overviewPage.getStatValue("Error Rate")).toBe("45.5%");
    });

    test("should show zero values for fresh project with no activity", async ({ page }) => {
      await page.route("**/api/v1/projects/*/stats", route => {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockStatsNoActivity)
        });
      });

      await navigateToOverview(page);
      await overviewPage.isStatVisible("Requests Today");
      await overviewPage.isStatVisible("Active Endpoints");
      await overviewPage.isStatVisible("Error Rate");

      expect(await overviewPage.getStatValue("Requests Today")).toBe("0");
      expect(await overviewPage.getStatValue("Active Endpoints")).toBe("0");
      expect(await overviewPage.getStatValue("Error Rate")).toBe("0%");
    });
  });

  test.describe("Recent Activity", () => {
    test("should display recent activity logs", async ({ page }) => {
      await page.route("**/api/v1/projects/*/stats", route => {
        route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(mockStatsSuccess) });
      });

      await page.route("**/api/v1/projects/*/logs/recent", route => {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockGetRecentLogsSuccess)
        });
      });

      await navigateToOverview(page);
      await expect(overviewPage.activityItems.first()).toBeVisible();
    });

    test("should show empty state when no recent logs exist", async ({ page }) => {
      await page.route("**/api/v1/projects/*/stats", route => {
        route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(mockStatsSuccess) });
      });

      await page.route("**/api/v1/projects/*/logs/recent", route => {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockGetRecentLogsEmpty)
        });
      });

      await navigateToOverview(page);
      await expect(overviewPage.emptyActivityMessage).toBeVisible();
    });
  });

  test.describe("Env Snippet", () => {
    test("should show copied feedback when copy button is clicked", async ({ page }) => {
      await page.route("**/api/v1/projects/*/stats", route => {
        route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(mockStatsSuccess) });
      });

      await page.route("**/api/v1/projects/*/logs/recent", route => {
        route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(mockGetRecentLogsSuccess) });
      });

      await navigateToOverview(page);
      await overviewPage.clickCopyButton();
      await overviewPage.isCopyFeedbackVisible();
    });
  });

});