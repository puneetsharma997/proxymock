import { test, expect } from "@playwright/test";
import { ProjectsPage } from "../fixtures/projects.page";
import { injectAuthState } from "../fixtures/auth.fixtures";
import { mockCreateProjectSuccess, mockGetProjectsEmpty, mockGetProjectsSuccess } from "../mocks/projects.mock";

test.describe("Projects Page", () => {
  let projectsPage: ProjectsPage;

  // bypass login screen
  test.beforeEach(async ({ page }) => {
    projectsPage = new ProjectsPage(page);
    await injectAuthState(page, "/projects");
  });

  test.describe("Initial Render", () => {
    test("should render header, search bar, and create button", async () => {
      await projectsPage.goTo();

      await expect(projectsPage.heading).toBeVisible();
      await expect(projectsPage.createButton).toBeVisible();
      await expect(projectsPage.searchBar).toBeVisible();
    });
  });

  test.describe("Empty State", () => {
    test("should show empty state when no projects exist", async ({ page }) => {
      // 1. Mock API (Empty response)
      await page.route("**/api/v1/projects*", route => {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockGetProjectsEmpty)
        });
      });

      await projectsPage.goTo();
      await expect(projectsPage.emptyStateText).toBeVisible();
      await expect(projectsPage.projectCards).toHaveCount(0);
    });
  });

  test.describe("Data Rendering", () => {
    test("should display project cards when API returns data", async ({ page }) => {
      // 1. Mock API (Success response with 2 projects)
      await page.route("**/api/v1/projects*", route => {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockGetProjectsSuccess)
        });
      });

      await projectsPage.goTo();
      await projectsPage.isProjectVisible("Test Project");
      await projectsPage.isProjectVisible("Another Project");

      await expect(projectsPage.projectCards).toHaveCount(2);
    });
  });

  test.describe("Search Functionality", () => {
    test("should trigger API call with search query param", async ({ page }) => {
      await page.route("**/api/v1/projects*", route => {
        route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(mockGetProjectsSuccess) });
      });

      await projectsPage.goTo();

      // wait for the request that contains the search text
      const searchRequestPromise = page.waitForRequest(request =>
        request.url().includes("search=ecom")
      );

      // type and wait for debounced api call
      await projectsPage.searchBar.fill("ecom");
      await searchRequestPromise;

      // verify the URL actually had the query param
      const request = await searchRequestPromise;
      expect(request.url()).toContain("search=ecom");
    });
  });

  test.describe("Create Project Flow", () => {
    test("should open modal when create button is clicked", async ({ page }) => {
      await page.route("**/api/v1/projects*", route => {
        route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(mockGetProjectsSuccess) });
      });

      await projectsPage.goTo();
      await projectsPage.clickCreateButton();

      await expect(projectsPage.modal).toBeVisible();
      await expect(projectsPage.modalNameInput).toBeVisible();
    })
  });

  test("should create a new project and update list", async ({ page }) => {
    await page.route('**/api/v1/projects', async (route, request) => {
      if (request.method() === 'POST') {
        // return success for Create Project
        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify(mockCreateProjectSuccess)
        });
      }
      else {
        // return list for GET
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(mockGetProjectsSuccess)
        });
      }
    });

    await projectsPage.goTo();
    await projectsPage.clickCreateButton();
    await projectsPage.fillNewProjectForm('My New API', 'Testing the creation flow');

    // wait for the POST request to be sent (ensures API was actually called)
    const postRequestPromise = page.waitForRequest(request =>
      request.url().includes('/api/v1/projects') && request.method() === 'POST'
    );

    await projectsPage.clickModalCreateButton();
    await postRequestPromise; // wait for api call

    await expect(projectsPage.modal).not.toBeVisible();
  });

});