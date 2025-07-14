import { useState, useEffect } from "react";
import { Link, Outlet } from "react-router"; // Fix: useRouter not react-router
import { FaBars, FaTimes } from "react-icons/fa";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";

const DashboardLayout = () => {
  const { user, logOut } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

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
    setSidebarOpen(false);
  };

  // common click handler for links
  const handleNavLinkClick = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`bg-red-600 text-white w-64 p-4 space-y-4 fixed md:static z-40 
        transform transition-transform duration-200 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0
        top-14 md:top-0 h-[calc(100%-3.5rem)] md:h-full`} // 👈 top-14 for sticky nav height
      >
        <h2 className="text-2xl font-bold mb-6">
          {isAdmin ? "Admin" : "User Dashboard"}
        </h2>

        <nav className="space-y-4">
          {isAdmin ? (
            <>
              <Link to="/dashboard/admin" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                Admin Dashboard
              </Link>
              <Link to="/dashboard/manage" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                Manage Users
              </Link>
              <Link to="/dashboard/approvedPremium" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                Approved Premium
              </Link>
              <Link to="/dashboard/approvedContactRequest" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                Approved Contact Request
              </Link>
              <Link to="/dashboard/adminsuccess" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                Admin Success story
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard/create" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                Create Biodata
              </Link>
              <Link to="/dashboard/success" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                Success Story
              </Link>
              <Link to="/dashboard/edit" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                Edit Biodata
              </Link>
              <Link to="/dashboard/view" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                View Biodata
              </Link>
              <Link to="/dashboard/contact-requests" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
                My Contact Request
              </Link>
              <Link to="/dashboard/favourites" onClick={handleNavLinkClick} className="block hover:bg-red-700 px-3 py-2 rounded">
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
      <div className="flex-1 md:ml-64 bg-gray-50  min-h-screen overflow-y-auto">
        {/* Mobile Top Dashboard Navbar */}
        <div className="md:hidden p-4 bg-white border-b shadow-sm flex justify-between items-center fixed top-16 right-0 left-0 z-50 h-14">
          {/* md:hidden p-4 bg-white border-b shadow-sm flex justify-between items-center fixed top-0 left-[64px] right-0 z-50 h-14 */}
          <h2 className="text-xl font-semibold text-red-600">
            {isAdmin ? "Admin Dashboard" : "Dashboard"}
          </h2>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-2xl text-red-600">
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <div className="p-4">

          {
            isAdmin ? (
                  <div className="p-6 max-w-4xl mx-auto bg-white rounded shadow text-center mt-12">
        <h2 className="text-2xl font-semibold text-red-600 mb-4">Welcome To Admin Dashboard!</h2>
        <p>You are operating as an admin.</p>
      </div>

            ) : (
              <div className="p-6 max-w-4xl mx-auto bg-white rounded shadow text-center mt-12">
        <h2 className="text-2xl font-semibold text-red-600 mb-4">Welcome to User Dashboard!</h2>
        {/* <p>If you want to make changes, please use the edit biodata section.</p> */}
      </div>
            )
          }
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
