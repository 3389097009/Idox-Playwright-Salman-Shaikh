import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";
import { navItems } from "../constants";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  return (
    <nav
      className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80"
      data-testid="navbar"
    >
      <div
        className="container px-4 mx-auto relative lg:text-sm"
        data-testid="navbar-container"
      >
        <div
          className="flex justify-between items-center"
          data-testid="navbar-content"
        >
          {/* Logo */}
          <div
            className="flex items-center flex-shrink-0"
            data-testid="navbar-logo-section"
          >
            <img
              className="h-10 w-10 mr-2"
              src={logo}
              alt="VirtualR Logo"
              data-testid="navbar-logo"
            />

            <span
              className="text-xl tracking-tight"
              data-testid="navbar-title"
            >
              Idox
            </span>
          </div>

          {/* Desktop Navigation */}
          <ul
            className="hidden lg:flex ml-14 space-x-12"
            data-testid="navbar-menu"
          >
            {navItems.map((item, index) => (
              <li
                key={index}
                data-testid={`nav-item-${index}`}
              >
                <a
                  href={item.href}
                  data-testid={`nav-link-${index}`}
                  aria-label={item.label}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Buttons */}
          <div
            className="hidden lg:flex justify-center space-x-12 items-center"
            data-testid="navbar-actions"
          >
            <Link
              to="/signup"
              className="py-2 px-3 border rounded-md"
              data-testid="signup-link"
            >
              Sign Up
            </Link>

            <Link
              to="/order-food"
              className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md"
              data-testid="create-account-button"
            >
              Order Food
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div
            className="lg:hidden md:flex flex-col justify-end"
            data-testid="mobile-menu-container"
          >
            <button
              onClick={toggleNavbar}
              data-testid="mobile-menu-button"
              aria-label="Toggle mobile menu"
            >
              {mobileDrawerOpen ? (
                <X data-testid="close-icon" />
              ) : (
                <Menu data-testid="menu-icon" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileDrawerOpen && (
          <div
            className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden"
            data-testid="mobile-drawer"
          >
            <ul data-testid="mobile-nav-menu">
              {navItems.map((item, index) => (
                <li
                  key={index}
                  className="py-4"
                  data-testid={`mobile-nav-item-${index}`}
                >
                  <a
                    href={item.href}
                    data-testid={`mobile-nav-link-${index}`}
                    aria-label={item.label}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div
              className="flex space-x-6"
              data-testid="mobile-navbar-actions"
            >
              <a
                href="#"
                className="py-2 px-3 border rounded-md"
                data-testid="mobile-signin-button"
              >
                Sign In
              </a>

              <a
                href="#"
                className="py-2 px-3 rounded-md bg-gradient-to-r from-orange-500 to-orange-800"
                data-testid="mobile-create-account-button"
              >
                Create an account
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;