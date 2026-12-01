import { Outlet } from "react-router-dom";
import Navbar from "../../components/layout/Navbar/Navbar";
import "./public-layout.scss";
import Loader from "../../components/common/Loader/Loader";
import { Suspense } from "react";

// Renders public layout
const PublicLayout = () => {
  return (
    <div className="public-layout">
      <Navbar />

      <main className="public-main-content">
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="public-footer">
        <p>© 2026 ProxyMock. Built for developers, by a developer.</p>
      </footer>
    </div>
  )
}

export default PublicLayout;
