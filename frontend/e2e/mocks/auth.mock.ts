// Fake JWT token for testing
const FAKE_TOKEN = "fake-jwt-token-for-e2e-testing-12345";

// Login Success Response
export const mockLoginSuccess = {
  success: true,
  token: FAKE_TOKEN,
  user: {
    id: "64f1a2b3c4d5e6f7g8h9i0j1",
    name: "Test User",
    email: "test@proxymock.com",
    provider: "local"
  }
};

// Login Error Response (Wrong Password)
export const mockLoginError = {
  success: false,
  message: "Invalid email or password."
};

// Register Success Response
export const mockRegisterSuccess = {
  success: true,
  token: FAKE_TOKEN,
  user: {
    id: "64f1a2b3c4d5e6f7g8h9i0j1",
    name: "New Test User",
    email: "new@proxymock.com",
    provider: "local"
  }
};

// Register Error Response (User Already Exists)
export const mockRegisterError = {
  success: false,
  message: "User already exists."
};