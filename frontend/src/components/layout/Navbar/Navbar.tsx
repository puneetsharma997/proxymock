import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import Logo from "../../../assets/icons/logo.svg";
import ThemeToggle from "../../common/ThemeToggle/ThemeToggle";
import CustomButton from "../../common/CustomButton/CustomButton";
import ProfileDropdown from "../../common/ProfileDropdown/ProfileDropdown";
import ProjectDropdown from "../../common/ProjectDropdown/ProjectDropdown";
import "./navbar.scss";
import { useAuthStore } from "../../../store";

// Navbar component
const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isProjectListPage = location.pathname === "/projects";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const token = useAuthStore((state) => state.token);
  const isAuthenticated = !!token;
  const logout = useAuthStore((state) => state.logout);

  // navigates to signup page
  const handleGetStarted = () => {
    navigate("/signup");
  };

  // handle logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // toggle mobile drawer visibility
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <header className="app-navbar">
      <div
        className={clsx("navbar-container", {
          "is-protected": isAuthenticated,
          "is-public": !isAuthenticated,
        })}
      >
        {/* left section - logo */}
        <div className="navbar-left">
          <Link to={isAuthenticated ? "/projects" : "/"} className="navbar-brand">
            <img src={Logo} alt="ProxyMock Logo" className="brand-icon" />
            <span className="brand-text">ProxyMock</span>
          </Link>
        </div>

        {/* right section  */}
        <div className="navbar-right">
          {/* public nav links */}
          {!isAuthenticated ? (
            <>
              <nav className="desktop-public-nav">
                {/* <Link to="/docs" className="public-nav-link">
                  Docs
                </Link> */}
                <ThemeToggle />
                <Link to="/login" className="public-nav-link">
                  Login
                </Link>
                <CustomButton
                  label="Get Started - Free"
                  type="primary"
                  shadowEffect="always-glow"
                  onClick={handleGetStarted}
                  className="nav-cta-btn"
                />
              </nav>

              {/* mobile menu toggle */}
              <button
                type="button"
                className="mobile-hamburger-btn"
                onClick={toggleMobileMenu}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </>
          )
            :
            (
              <div className="protected-actions">
                {!isProjectListPage && <ProjectDropdown />}
                <ThemeToggle />
                <ProfileDropdown onLogout={handleLogout} />
              </div>
            )
          }
        </div>
      </div>

      {/* Public Mobile Drawer Overlay */}
      {!isAuthenticated && isMobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <Link
            to="/docs"
            className="mobile-nav-link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Docs
          </Link>
          <Link
            to="/login"
            className="mobile-nav-link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Login
          </Link>
          <div className="mobile-nav-actions">
            <ThemeToggle />
            <CustomButton
              label="Get Started - Free"
              type="primary"
              shadowEffect="always-glow"
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleGetStarted();
              }}
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;