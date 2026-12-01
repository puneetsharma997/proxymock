import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ROUTES } from "./path";
import { lazy } from "react";
import PublicLayout from "../layouts/PublicLayout/PublicLayout";
import ProtectedLayout from "../layouts/ProtectedLayout/ProtectedLayout";
import AuthLayout from "../layouts/AuthLayout/AuthLayout";

// Public Routes
const LandingPage = lazy(() => import("../pages/public/Landing/Landing"));
// const DocsPage = lazy(() => import("../pages/public/Docs/Docs"));
const LoginPage = lazy(() => import("../pages/auth/Login/Login"));
const SignUpPage = lazy(() => import("../pages/auth/SignUp/SignUp"));

// Protected Routes
const ProjectsDashboard = lazy(() => import("../pages/protected/Projects/Projects"));
const ProjectOverview = lazy(() => import("../pages/protected/Overview/Overview"));
const RulesPage = lazy(() => import("../pages/protected/Rules/Rules"));
const ManageRulesPage = lazy(() => import("../pages/protected/ManageRules/ManageRules"));
const LogsPage = lazy(() => import("../pages/protected/LiveLogs/LiveLogs"));
const ChaosPage = lazy(() => import("../pages/protected/Chaos/Chaos"));
const SettingsPage = lazy(() => import("../pages/protected/Settings/Settings"));


// Create browser router for routes
const router = createBrowserRouter([
  // auth routes
  {
    element: <AuthLayout />,
    children: [
      { path: ROUTES.LOGIN, element: <LoginPage /> },
      { path: ROUTES.SIGNUP, element: <SignUpPage /> },
    ]
  },

  // public routes
  {
    element: <PublicLayout />,
    children: [
      { path: ROUTES.HOME, element: <LandingPage /> },
      // { path: ROUTES.DOCS, element: <DocsPage /> },
    ]
  },

  // protected routes
  {
    element: <ProtectedLayout />,
    children: [
      { path: ROUTES.PROJECTS, element: <ProjectsDashboard /> },
      { path: ROUTES.PROJECT_OVERVIEW, element: <ProjectOverview /> },
      { path: ROUTES.RULES, element: <RulesPage /> },
      { path: ROUTES.CREATE_RULE, element: <ManageRulesPage /> },
      { path: ROUTES.EDIT_RULE, element: <ManageRulesPage /> },
      { path: ROUTES.LOGS, element: <LogsPage /> },
      { path: ROUTES.CHAOS, element: <ChaosPage /> },
      { path: ROUTES.SETTINGS, element: <SettingsPage /> },
    ]
  },
]);

// Export router provider
export const AppRouter = () => {
  return (
    <RouterProvider router={router} />
  )
}