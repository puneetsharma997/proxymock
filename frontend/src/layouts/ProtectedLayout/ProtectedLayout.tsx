import { Navigate, Outlet, useLocation } from "react-router-dom";
import Navbar from "../../components/layout/Navbar/Navbar";
import Sidebar from "../../components/layout/Sidebar/Sidebar";
import clsx from "clsx";
import "./protected-layout.scss";
import { Suspense } from "react";
import ScrollToTop from "../../components/common/ScrollToTop/ScrollToTop";
import { useAuthStore } from "../../store";

// Renders protected layout and Act as a route level Auth Guard
const ProtectedLayout = () => {
  const location = useLocation();
  const isProjectsListPage = location.pathname === "/projects";

  // check token state from zustand
  const token = useAuthStore((state) => state.token);
  const isAuthenticated = !!token;

  // if not authenticated, redirect to login page
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return (
    <div className="protected-layout">
      <ScrollToTop />
      <Navbar />

      <div className="protected-layout-body">
        {!isProjectsListPage && <Sidebar />}

        <main
          className={clsx("protected-main-content", {
            "full-width": isProjectsListPage,
          })}
        >
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
      </div>

    </div>
  )
}

export default ProtectedLayout;
