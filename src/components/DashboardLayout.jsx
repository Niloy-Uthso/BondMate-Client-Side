import { useState, useEffect } from "react";
import { Link, Outlet } from "react-router";
import { FaBars, FaTimes } from "react-icons/fa";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";

const DashboardLayout = () => {
  const { user, logOut } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Get user role
  useEffect(() => {
    const fetchRole = async () => {
      if (user?.email) {
        const res = await axiosSecure.get(`/users/${user.email}`);
        setIsAdmin(res.data.role === "admin");
      }
    };
    fetchRole();
  }, [user, axiosSecure]);

  const handleLogout = async () => {
    await logOut();
  };

  return (
    <div className="flex h-screen  overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`bg-red-600 text-white w-64 p-4 space-y-4 fixed md:static top-0 left-0 h-full z-40 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-200 md:translate-x-0`}
      >
        <h2 className="text-2xl font-bold mb-6">
          {isAdmin ? "Admin" : "User Dashboard"}
        </h2>

        <nav className="space-y-4">
          {isAdmin ? (
            <>
              <Link to="/dashboard/admin" className="block hover:bg-red-700 px-3 py-2 rounded">
                Admin Dashboard
              </Link>
              <Link to="/dashboard/manage" className="block hover:bg-red-700 px-3 py-2 rounded">
                Manage Users
              </Link>
              <Link to="/dashboard/approvedPremium" className="block hover:bg-red-700 px-3 py-2 rounded">
                Approved Premium
              </Link>
              <Link to="/dashboard/approvedContactRequest" className="block hover:bg-red-700 px-3 py-2 rounded">
                Approved Contact Request
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard/create" className="block hover:bg-red-700 px-3 py-2 rounded">
                Create Biodata
              </Link>
                <Link to="/dashboard/success" className="block hover:bg-red-700 px-3 py-2 rounded">
                Success Story
              </Link>
              <Link to="/dashboard/edit" className="block hover:bg-red-700 px-3 py-2 rounded">
                Edit Biodata
              </Link>
              <Link to="/dashboard/view" className="block hover:bg-red-700 px-3 py-2 rounded">
                View Biodata
              </Link>
              <Link to="/dashboard/contact-requests" className="block hover:bg-red-700 px-3 py-2 rounded">
                My Contact Request
              </Link>
              <Link to="/dashboard/favourites" className="block hover:bg-red-700 px-3 py-2 rounded">
                Favourites
              </Link>
            </>
          )}

          <button
            onClick={handleLogout}
            className="w-full text-left hover:bg-red-700 px-3 py-2 rounded"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 bg-gray-50 min-h-screen overflow-y-auto">
        <div className="md:hidden p-4 bg-white border-b shadow-sm flex justify-between items-center sticky top-0 z-50">
          <h2 className="text-xl font-semibold text-red-600">
            {isAdmin ? "Admin Dashboard" : "Dashboard"}
          </h2>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-2xl text-red-600">
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
