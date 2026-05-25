import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom'; // Use NavLink for active styling
import { FaBars, FaTimes } from 'react-icons/fa'; // Import icons

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Define NavLink active style
  const activeClassName = "text-blue-800 border-b-2 border-blue-800";
  const inactiveClassName = "text-gray-800 hover:text-blue-800";
  const mobileActiveClassName = "text-blue-800 bg-blue-50 block px-3 py-2 rounded-md text-base font-medium";
  const mobileInactiveClassName = "text-gray-800 hover:text-blue-800 block px-3 py-2 rounded-md text-base font-medium";

  // Helper function for NavLink className
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) => 
    `${isActive ? activeClassName : inactiveClassName} px-3 py-2 rounded-md text-sm font-medium`;

  const getMobileNavLinkClass = ({ isActive }: { isActive: boolean }) => 
    isActive ? mobileActiveClassName : mobileInactiveClassName;


  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link to="/"> {/* Logo links to home */}
                <img className="h-12" src="https://via.placeholder.com/150x50?text=Army+Burn+Hall+College" alt="College Logo" />
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={getNavLinkClass} end>Home</NavLink>
              <NavLink to="/about" className={getNavLinkClass}>About Us</NavLink>
              <NavLink to="/campus-life" className={getNavLinkClass}>Campus Life</NavLink>
              <NavLink to="/admission" className={getNavLinkClass}>Admission</NavLink>
              <NavLink to="/academics" className={getNavLinkClass}>Academics</NavLink>
              <NavLink to="/boarding-life" className={getNavLinkClass}>Boarding Life</NavLink>
              <NavLink to="/gallery" className={getNavLinkClass}>Gallery</NavLink>
              <NavLink to="/publications" className={getNavLinkClass}>Publications</NavLink>
              {/* Add Admin link later, possibly conditional */}
              {/* <NavLink to="/admin" className={getNavLinkClass}>Admin</NavLink> */}
            </div>
          </div>
          <div className="md:hidden">
            {/* Mobile menu button */} 
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:text-blue-800 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
              onClick={toggleMobileMenu}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <FaTimes className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <FaBars className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state. */} 
      <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
           <NavLink to="/" className={getMobileNavLinkClass} onClick={toggleMobileMenu} end>Home</NavLink>
           <NavLink to="/about" className={getMobileNavLinkClass} onClick={toggleMobileMenu}>About Us</NavLink>
           <NavLink to="/campus-life" className={getMobileNavLinkClass} onClick={toggleMobileMenu}>Campus Life</NavLink>
           <NavLink to="/admission" className={getMobileNavLinkClass} onClick={toggleMobileMenu}>Admission</NavLink>
           <NavLink to="/academics" className={getMobileNavLinkClass} onClick={toggleMobileMenu}>Academics</NavLink>
           <NavLink to="/boarding-life" className={getMobileNavLinkClass} onClick={toggleMobileMenu}>Boarding Life</NavLink>
           <NavLink to="/gallery" className={getMobileNavLinkClass} onClick={toggleMobileMenu}>Gallery</NavLink>
           <NavLink to="/publications" className={getMobileNavLinkClass} onClick={toggleMobileMenu}>Publications</NavLink>
           {/* <NavLink to="/admin" className={getMobileNavLinkClass} onClick={toggleMobileMenu}>Admin</NavLink> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 