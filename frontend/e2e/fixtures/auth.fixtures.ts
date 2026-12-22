import { Page } from "@playwright/test"
import { mockLoginSuccess } from "../mocks/auth.mock";

/**
 * Injects fake auth state into localStorage.
 * This bypasses the login screen and makes the app think the user is logged in.
 */
export async function injectAuthState(page: Page, targetUrl: string = '/projects') {
  await page.goto(targetUrl);

  await page.evaluate((authData) => {
    localStorage.setItem("auth-storage", JSON.stringify({
      state: {
        user: authData.user,
        token: authData.token,
      },
      version: 0
    }));
  }, mockLoginSuccess);

  // Reload page so Zustand hydrates from the new localStorage
  await page.reload();
}