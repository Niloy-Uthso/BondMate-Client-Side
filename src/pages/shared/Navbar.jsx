import { useState } from "react";
import { Link } from "react-router";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = (
    <>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/biodatas">Biodatas</Link></li>
      <li><Link to="/about">About Us</Link></li>
      <li><Link to="/contact">Contact Us</Link></li>
      {user ? (
        <li><Link to="/dashboard">Dashboard</Link></li>
      ) : (
        <li><Link to="/login">Login</Link></li>
      )}
    </>
  );

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-red-600">
            <img src="/logo.png" alt="BondMate" className="h-8 w-8 object-cover" />
            BondMate
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
            {menuItems}
          </ul>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <ul className="flex flex-col items-start p-4 gap-3 text-gray-700 font-medium">
            {menuItems}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
