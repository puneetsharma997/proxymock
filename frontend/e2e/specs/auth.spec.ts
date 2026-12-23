import { test, expect } from "@playwright/test"
import { AuthPage } from "../fixtures/auth.page";
import { mockLoginError, mockLoginSuccess, mockRegisterError, mockRegisterSuccess } from "../mocks/auth.mock";

test.describe("Authentication Flow", () => {
  let authPage: AuthPage;

  test.beforeEach(async ({ page }) => {
    authPage = new AuthPage(page);
  });

  // Login Page
  test.describe("Login Page", () => {
    test("should render login form with all fields", async () => {
      await authPage.goToLogin();

      await expect(authPage.loginEmailInput).toBeVisible();
      await expect(authPage.loginPasswordInput).toBeVisible();
      await expect(authPage.loginSubmitButton).toBeVisible();
      await expect(authPage.signupLink).toBeVisible();
    })

    test("should login successfully and redirect", async ({ page }) => {
      // Mock API to return success
      await page.route("**/api/v1/auth/login", route => {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockLoginSuccess)
        });
      });

      await authPage.goToLogin();
      await authPage.login("test@proxymock.com", "securepass123@");
      await expect(page).toHaveURL(/.*\/projects/);
    });

    test("should show error for invalid credentials", async ({ page }) => {
      // Mock API to return 401
      await page.route("**/api/v1/auth/login", route => {
        route.fulfill({
          status: 401,
          contentType: "application/json",
          body: JSON.stringify(mockLoginError)
        });
      });

      await authPage.goToLogin();
      await authPage.login("wrong@test.com", "wrongpassword");
      await expect(authPage.errorMessage).toBeVisible();
    });

    test("should navigate to signup page", async ({ page }) => {
      await authPage.goToLogin();
      await authPage.navigateToSignup();

      await expect(page).toHaveURL(/.*\/signup/);
      await expect(authPage.registerNameInput).toBeVisible();
    });
  });

  // Register Page
  test.describe("Register Page", () => {
    test("should render register form with all fields", async () => {
      await authPage.goToRegister();

      await expect(authPage.registerNameInput).toBeVisible();
      await expect(authPage.registerEmailInput).toBeVisible();
      await expect(authPage.registerPasswordInput).toBeVisible();
      await expect(authPage.registerSubmitButton).toBeVisible();
      await expect(authPage.loginLink).toBeVisible();
    });

    test("should register successfully and redirect", async ({ page }) => {
      // Mock API to return success
      await page.route("**/api/v1/auth/register", route => {
        route.fulfill({
          status: 201,
          contentType: "application/json",
          body: JSON.stringify(mockRegisterSuccess)
        });
      });

      await authPage.goToRegister();
      await authPage.register("New User", "new@proxymock.com", "SecurePass123@");
      await expect(page).toHaveURL(/.*\/projects/);
    });

    test("should show error for existing user", async ({ page }) => {
      // Mock API to return 400
      await page.route("**/api/v1/auth/register", route => {
        route.fulfill({
          status: 400,
          contentType: "application/json",
          body: JSON.stringify(mockRegisterError)
        });
      });

      await authPage.goToRegister();
      await authPage.register("Existing User", "existing@test.com", "SecurePass123!");
      await expect(authPage.errorMessage).toBeVisible();
    });

    test("should navigate to login page", async ({ page }) => {
      await authPage.goToRegister();
      await authPage.navigateToLogin();

      await expect(page).toHaveURL(/.*\/login/);
      await expect(authPage.loginEmailInput).toBeVisible();
    });
  });

});