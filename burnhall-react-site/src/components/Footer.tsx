import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'; // Import social icons

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-12 mt-auto"> {/* mt-auto pushes footer down */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Contact Info Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Army Burn Hall College</h4>
            <p className="text-gray-400">Abbottabad, Pakistan</p>
            <p className="text-gray-400 mt-2">Phone: +92 123 4567890</p> {/* Replace with actual */} 
            <p className="text-gray-400">Email: info@burnhall.edu.pk</p> {/* Replace with actual */} 
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/admission" className="text-gray-400 hover:text-white">Admission</Link></li>
              <li><Link to="/academics" className="text-gray-400 hover:text-white">Academics</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-white">Gallery</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">Student Portal</a></li> {/* Placeholder link */} 
              <li><a href="#" className="text-gray-400 hover:text-white">Faculty Portal</a></li> {/* Placeholder link */} 
              <li><Link to="/publications" className="text-gray-400 hover:text-white">Publications</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Contact Us</a></li> {/* Placeholder link - maybe a dedicated Contact page later? */} 
            </ul>
          </div>

          {/* Connect With Us Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white"><FaFacebookF className="text-xl" /></a> {/* Replace # with actual link */} 
              <a href="#" className="text-gray-400 hover:text-white"><FaTwitter className="text-xl" /></a>   {/* Replace # with actual link */} 
              <a href="#" className="text-gray-400 hover:text-white"><FaInstagram className="text-xl" /></a> {/* Replace # with actual link */} 
              <a href="#" className="text-gray-400 hover:text-white"><FaLinkedinIn className="text-xl" /></a> {/* Replace # with actual link */} 
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Army Burn Hall College. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer; 