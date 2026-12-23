import { Page, Locator } from "@playwright/test"

export class AuthPage {
  readonly page: Page;

  // Login Page Selectors
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginSubmitButton: Locator;
  readonly signupLink: Locator;

  // Register Page Selectors
  readonly registerNameInput: Locator;
  readonly registerEmailInput: Locator;
  readonly registerPasswordInput: Locator;
  readonly registerSubmitButton: Locator;
  readonly loginLink: Locator;

  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Login Page
    this.loginEmailInput = page.getByPlaceholder("dev@example.com");
    this.loginPasswordInput = page.getByPlaceholder("••••••••");
    this.loginSubmitButton = page.getByRole("button", { name: /Sign in to Dashboard/ });
    this.signupLink = page.getByRole("link", { name: /Sign up/ });

    // Register Page
    this.registerNameInput = page.getByPlaceholder("John Doe");
    this.registerEmailInput = page.getByPlaceholder("dev@example.com");
    this.registerPasswordInput = page.getByPlaceholder("Min. 8 characters");
    this.registerSubmitButton = page.getByRole("button", { name: /Create Account/ });
    this.loginLink = page.getByRole("link", { name: /Login to your account/ });

    this.errorMessage = page.getByText(/Invalid email or password|User already exists/i);
  }

  // Login Actions
  async goToLogin() {
    await this.page.goto("/login");
  }

  async fillLoginForm(email: string, password: string) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
  }

  async submitLogin() {
    await this.loginSubmitButton.click();
  }

  async login(email: string, password: string) {
    await this.fillLoginForm(email, password);
    await this.submitLogin();
  }

  // Register Actions
  async goToRegister() {
    await this.page.goto("/signup");
  }

  async fillRegisterForm(name: string, email: string, password: string) {
    await this.registerNameInput.fill(name);
    await this.registerEmailInput.fill(email);
    await this.registerPasswordInput.fill(password);
  }

  async submitRegister() {
    await this.registerSubmitButton.click();
  }

  async register(name: string, email: string, password: string) {
    await this.fillRegisterForm(name, email, password);
    await this.submitRegister();
  }

  // Navigation
  async navigateToSignup() {
    await this.signupLink.click();
  }

  async navigateToLogin() {
    await this.loginLink.click();
  }
}