import { Page } from "@playwright/test";
import { mockCreateProjectSuccess, mockGetProjectsSuccess } from "../mocks/projects.mock";
import { mockCreateRuleSuccess, mockGetRulesSuccess } from "../mocks/rules.mock";
import { mockStatsSuccess } from "../mocks/stats.mock";
import { mockGetLogsSuccess, mockSSEConnectedEvent, mockSSENewLogEvent } from "../mocks/logs.mock";

// --- Helper: Standard JSON API Mocking ---
async function mockJsonApi(page: Page, urlPattern: string, body: unknown, status = 200) {
  await page.route(urlPattern, route => {
    route.fulfill({
      status,
      contentType: "application/json",
      body: JSON.stringify(body)
    });
  });
}

// --- Feature-Specific Mocks ---
export async function mockProjectsAPI(page: Page) {
  // GET /api/v1/projects (List)
  await mockJsonApi(page, "**/api/v1/projects", mockGetProjectsSuccess);
  // POST/GET/PUT/DELETE /api/v1/projects/:id (Catch-all for single project ops)
  await mockJsonApi(page, "**/api/v1/projects/*", mockCreateProjectSuccess);
}

export async function mockRulesAPI(page: Page) {
  await mockJsonApi(page, "**/api/v1/projects/*/rules", mockGetRulesSuccess);
  await mockJsonApi(page, "**/api/v1/projects/*/rules/*", mockCreateRuleSuccess);
}

export async function mockStatsAPI(page: Page) {
  await mockJsonApi(page, "**/api/v1/projects/*/stats", mockStatsSuccess);
}

export async function mockLogsAPI(page: Page) {
  // Paginated History (JSON)
  await mockJsonApi(page, "**/api/v1/projects/*/logs", mockGetLogsSuccess);
  await mockJsonApi(page, "**/api/v1/projects/*/logs/*", mockGetLogsSuccess); // Single log details

  // SSE Stream (Special Handling for Live Traffic)
  await page.route("**/api/v1/projects/*/logs/stream", route => {
    route.fulfill({
      status: 200,
      contentType: "text/event-stream",
      headers: {
        "Cache-Control": "no-cache",
        "Connection": "keep-alive"
      },
      // Combine "connected" event and a "new log" event
      body: mockSSEConnectedEvent + mockSSENewLogEvent
    });
  });
}


export async function mockAllAPIs(page: Page) {
  await mockProjectsAPI(page);
  await mockRulesAPI(page);
  await mockStatsAPI(page);
  await mockLogsAPI(page);
}