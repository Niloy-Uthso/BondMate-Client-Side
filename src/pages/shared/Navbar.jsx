import { useState } from "react";
import { Link } from "react-router";
import { FaBars, FaTimes } from "react-icons/fa";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logOut } = useAuth();

  const handleLogout = async () => {
    try {
      await logOut();
      handleLinkClick(); // Close menu on logout too
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const menuItems = (
    <>
      <li>
        <Link to="/" onClick={handleLinkClick}>
          Home
        </Link>
      </li>
      <li>
        <Link to="/biodatas" onClick={handleLinkClick}>
          Biodatas
        </Link>
      </li>
      <li>
        <Link to="/about" onClick={handleLinkClick}>
          About Us
        </Link>
      </li>
      <li>
        <Link to="/contact" onClick={handleLinkClick}>
          Contact Us
        </Link>
      </li>

      {user ? (
        <>
          <li>
            <Link to="/dashboard" onClick={handleLinkClick}>
              Dashboard
            </Link>
          </li>
          <li>
            <button
              onClick={handleLogout}
              className="hover:text-red-600 duration-200"
            >
              Logout
            </button>
          </li>
        </>
      ) : (
        <li>
          <Link to="/login" onClick={handleLinkClick}>
            Login
          </Link>
        </li>
      )}
    </>
  );

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl text-red-600"
            onClick={handleLinkClick}
          >
            <img
              src="https://i.ibb.co/pv2LMGLX/Untitled-design.png"
              alt="BondMate"
              className="h-8 w-8 object-cover"
            />
            BondMate
          </Link>

          <ul className="hidden md:flex space-x-6 items-center text-gray-700 font-medium">
            {menuItems}

            {user?.photoURL && (
              <img
                src={user.photoURL}
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover border-2 border-red-500"
                title={`${user.displayName || "User"} | ${user.email || ""}`}
              />
            )}
          </ul>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <ul className="flex flex-col items-start p-4 gap-3 text-gray-700 font-medium">
            {menuItems}

            {user?.photoURL && (
              <img
                src={user.photoURL}
                alt="Profile"
                className="w-10 h-10 rounded-full border-2 border-red-500 mt-2"
                title={user.displayName || "User"}
              />
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
