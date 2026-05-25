import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Placeholder components (we'll create these next)
// const NavbarPlaceholder: React.FC = () => <div className="bg-gray-200 p-4">Navbar Placeholder</div>;
// const FooterPlaceholder: React.FC = () => <div className="bg-gray-800 text-white p-4 mt-8">Footer Placeholder</div>;

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout; 