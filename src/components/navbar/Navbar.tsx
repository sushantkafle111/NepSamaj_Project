import React, { useState } from 'react';
import {
  FaHome,
  FaUsers,
  FaNewspaper,
  FaFire,
  FaUserCircle,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  onLoginClick:  () => void
  onSignupClick: () => void
}

const navItems = [
  { id: 'home',      label: 'Home',      icon: <FaHome      className="text-xl" />, path: '/home'           },
  { id: 'community', label: 'Community', icon: <FaUsers     className="text-xl" />, path: '/community'    },
  { id: 'news',      label: 'News',      icon: <FaNewspaper className="text-xl" />, path: '/news'       },
  { id: 'trending',  label: 'Trending',  icon: <FaFire      className="text-xl" />, path: '/trending'   },
];

const Navbar: React.FC<NavbarProps> = ({ onLoginClick, onSignupClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation(); // tells you which page you are on

  // automatically highlights the active tab based on current URL
  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                NepSamaj
              </h1>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive(item.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </div>

            {/* Right side — Profile + Auth buttons */}
            <div className="hidden md:flex items-center space-x-3">

              {/* Profile link */}
              <Link
                to="/u/sushantk"
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  location.pathname.startsWith('/u/')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <FaUserCircle className="text-2xl" />
                <span className="font-medium">Profile</span>
              </Link>

              {/* Login button */}
              <button
                onClick={onLoginClick}
                className="px-4 py-2 rounded-lg border-2 border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition-colors"
              >
                Log In
              </button>

              {/* Signup button */}
              <button
                onClick={onSignupClick}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
              >
                Sign Up
              </button>

            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-600 hover:text-blue-600 transition-colors"
            >
              {isMobileMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
            </button>

          </div>
        </div>

        {/* Mobile dropdown */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-white border-t border-gray-100 py-2">

            {/* Nav links */}
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 w-full px-6 py-3 transition-colors ${
                  isActive(item.path)
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}

            <div className="border-t border-gray-100 my-2" />

            {/* Profile */}
            <Link
              to="/u/sushantk"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center space-x-3 w-full px-6 py-3 text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors"
            >
              <FaUserCircle className="text-xl" />
              <span className="font-medium">Profile</span>
            </Link>

            <div className="border-t border-gray-100 my-2" />

            {/* Auth buttons mobile */}
            <div className="flex gap-2 px-6 py-2">
              <button
                onClick={() => { onLoginClick(); setIsMobileMenuOpen(false); }}
                className="flex-1 py-2 rounded-lg border-2 border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition-colors text-sm"
              >
                Log In
              </button>
              <button
                onClick={() => { onSignupClick(); setIsMobileMenuOpen(false); }}
                className="flex-1 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors text-sm"
              >
                Sign Up
              </button>
            </div>

          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;