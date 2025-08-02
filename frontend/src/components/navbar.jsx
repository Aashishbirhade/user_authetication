

import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../Usercontext";

const Navbar = () => {
  const { isLoggedIn, user = {}, logout, selectedHotel } = useContext(UserContext);
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
    setIsMobileMenuOpen(false);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) && 
          !event.target.closest('.mobile-menu-button')) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isDropdownOpen || isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen, isMobileMenuOpen]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "py-2 bg-white shadow-xl" : "py-4 bg-gradient-to-r from-blue-600 to-indigo-700"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-300">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-blue-600" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7z"/>
            </svg>
          </div>
          <span className={`text-2xl font-bold ${scrolled ? "text-blue-600" : "text-white"}`}>
            TourSetu
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-1">
          <NavLink to="/" scrolled={scrolled} icon="🏠">Home</NavLink>
          <NavLink to="/about" scrolled={scrolled} icon="🏨">Hotels</NavLink>
          <NavLink to="/NearbySearch" scrolled={scrolled} icon="🗺️">Map</NavLink>
          <NavLink to="/Trip" scrolled={scrolled} icon="✈️">Trips</NavLink>
          <NavLink to="/Timepass" scrolled={scrolled} icon="🧾">Bills</NavLink>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMobileMenu}
            className={`mobile-menu-button p-2 rounded-md focus:outline-none ${scrolled ? "text-blue-600" : "text-white"}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Auth Section */}
        <div className="hidden md:flex items-center space-x-4">
          {isLoggedIn ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={toggleDropdown}
                className="flex items-center space-x-2 focus:outline-none group"
              >
                <div className={`w-10 h-10 rounded-full border-2 ${scrolled ? "border-blue-500" : "border-white"} overflow-hidden shadow-md group-hover:shadow-lg transition-all`}>
                  <img
                    src={user?.avatar || "user.png"}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "user.png";
                    }}
                  />
                </div>
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl overflow-hidden animate-fade-in z-50 border border-gray-100">
                  <div className="p-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                    <p className="font-medium">{user?.name || "Welcome"}</p>
                    <p className="text-xs text-blue-100">{user?.email || ""}</p>
                  </div>
                  <Link to="/profile" className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 transition duration-300 border-b border-gray-100">
                    <span className="mr-2">👤</span> Profile
                  </Link>
                  <Link to="/settings" className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 transition duration-300 border-b border-gray-100">
                    <span className="mr-2">⚙️</span> Settings
                  </Link>
                  <button onClick={handleLogout} className="flex items-center w-full text-left px-4 py-3 text-gray-700 hover:bg-blue-50 transition duration-300">
                    <span className="mr-2">🚪</span> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className={`px-4 py-2 rounded-lg font-medium transition-all ${scrolled ? "text-blue-600 hover:bg-blue-50" : "text-white hover:bg-white hover:bg-opacity-10"}`}>
                Login
              </Link>
              <Link to="/register" className={`px-4 py-2 rounded-lg font-medium transition-all ${scrolled ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-white text-blue-600 hover:bg-gray-100"}`}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        ref={mobileMenuRef}
        className={`fixed inset-0 z-40 transform transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        style={{
          width: "90%",
          left: "auto",
          right: 0,
          height: "90vh",
          top: "10vh",
          backgroundColor: scrolled ? "white" : "#4f46e5",
          boxShadow: "-5px 0 15px rgba(0,0,0,0.1)",
          borderRadius: "10px 0 0 0"
        }}
      >
        <div className="h-full flex flex-col">
          <div className="flex-1 overflow-y-auto px-6 pb-10">
            <div className="flex flex-col space-y-6">
              <MobileNavLink to="/" scrolled={scrolled} icon="🏠" onClick={closeMobileMenu}>
                Home
              </MobileNavLink>
              <MobileNavLink to="/about" scrolled={scrolled} icon="🏨" onClick={closeMobileMenu}>
                Hotels
              </MobileNavLink>
              <MobileNavLink to="/NearbySearch" scrolled={scrolled} icon="🗺️" onClick={closeMobileMenu}>
                Map
              </MobileNavLink>
              <MobileNavLink to="/Trip" scrolled={scrolled} icon="✈️" onClick={closeMobileMenu}>
                Trips
              </MobileNavLink>
              <MobileNavLink to="/Timepass" scrolled={scrolled} icon="🧾" onClick={closeMobileMenu}>
                Bills
              </MobileNavLink>

              <div className="border-t border-gray-200 my-4"></div>

              {isLoggedIn ? (
                <>
                  <MobileNavLink to="/profile" scrolled={scrolled} icon="👤" onClick={closeMobileMenu}>
                    Profile
                  </MobileNavLink>
                  <MobileNavLink to="/settings" scrolled={scrolled} icon="⚙️" onClick={closeMobileMenu}>
                    Settings
                  </MobileNavLink>
                  <button
                    onClick={handleLogout}
                    className={`flex items-center px-4 py-3 rounded-lg font-medium transition-all w-full text-left ${scrolled ? "text-gray-700 hover:bg-blue-50" : "text-white hover:bg-white hover:bg-opacity-10"}`}
                  >
                    <span className="mr-3">🚪</span> Logout
                  </button>
                </>
              ) : (
                <>
                  <MobileNavLink to="/login" scrolled={scrolled} icon="🔑" onClick={closeMobileMenu}>
                    Login
                  </MobileNavLink>
                  <MobileNavLink 
                    to="/register" 
                    scrolled={scrolled} 
                    icon="📝"
                    className={`${scrolled ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-white text-blue-600 hover:bg-gray-100"}`}
                    onClick={closeMobileMenu}
                  >
                    Register
                  </MobileNavLink>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Reusable NavLink component for desktop
const NavLink = ({ to, children, scrolled, icon }) => (
  <Link
    to={to}
    className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${scrolled ? "text-gray-700 hover:text-blue-600 hover:bg-blue-50" : "text-white hover:bg-white hover:bg-opacity-10"}`}
  >
    <span className="mr-2">{icon}</span>
    {children}
  </Link>
);

// Reusable NavLink component for mobile
const MobileNavLink = ({ to, children, scrolled, icon, onClick, className = "" }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center px-4 py-3 rounded-lg font-medium transition-all ${scrolled ? "text-gray-700 hover:bg-blue-50" : "text-white hover:bg-white hover:bg-opacity-10"} ${className}`}
  >
    <span className="mr-3 text-xl">{icon}</span>
    <span className="text-lg">{children}</span>
  </Link>
);

export default Navbar;