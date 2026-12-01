import { Link, Outlet } from "react-router-dom";
import "./auth-layout.scss";
import { ArrowLeft } from "lucide-react";
import ThemeToggle from "../../components/common/ThemeToggle/ThemeToggle";
import { Suspense } from "react";
import Loader from "../../components/common/Loader/Loader";

const AuthLayout = () => {

  return (
    <div className="auth-layout">
      <header className="auth-top-nav">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>

        <ThemeToggle />
      </header>

      <main className="auth-main-content">
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

export default AuthLayout;
