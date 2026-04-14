import { Link, useLocation } from "react-router";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useState, useEffect } from "react";
import logoWhite from "../../imports/EON-logo-white.png";
import "./FloatingNavbar.css";

export function FloatingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navigation = [
    { name: "Home", path: "/" },
    { name: "Podcasts", path: "/point-of-view" },
    { name: "Courses", path: "/courses" },
    { name: "Matrix", path: "/matrix-membership" },
    { name: "Docs", path: "/documentaries" },
    { name: "Merch", path: "/merch" },
  ];

  return (
    <div className="floating-navbar-wrapper">
      <header
        className={`floating-navbar ${scrolled ? "floating-navbar--scrolled" : ""}`}
      >
        {/* Inner glass shine overlay */}
        <div className="floating-navbar__shine" />

        <nav className="floating-navbar__inner">
          {/* Left — Logo */}
          <Link to="/" className="floating-navbar__logo" aria-label="EON Home">
            <img
              src={logoWhite}
              alt="EON Podcasts"
              className="floating-navbar__logo-img"
            />
          </Link>

          {/* Center — Desktop Navigation Links */}
          <div className="floating-navbar__links">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`floating-navbar__link ${
                  location.pathname === item.path
                    ? "floating-navbar__link--active"
                    : ""
                }`}
              >
                <span className="floating-navbar__link-bg" />
                <span className="floating-navbar__link-text">{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Right — Actions */}
          <div className="floating-navbar__actions">
            <Link
              to="/cart"
              className="floating-navbar__cart"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="floating-navbar__cart-icon" />
            </Link>

            <Link to="/login" className="floating-navbar__cta">
              <span className="floating-navbar__cta-glow" />
              <span className="floating-navbar__cta-text">Get Connected</span>
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="floating-navbar__hamburger"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="floating-navbar__hamburger-icon" />
              ) : (
                <Menu className="floating-navbar__hamburger-icon" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Dropdown */}
      <div
        className={`floating-mobile-menu ${mobileMenuOpen ? "floating-mobile-menu--open" : ""}`}
      >
        <div className="floating-mobile-menu__inner">
          {navigation.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`floating-mobile-menu__link ${
                location.pathname === item.path
                  ? "floating-mobile-menu__link--active"
                  : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
          <div className="floating-mobile-menu__divider" />
          <Link
            to="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="floating-mobile-menu__cta"
          >
            Get Connected
          </Link>
        </div>
      </div>

      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <div
          className="floating-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
