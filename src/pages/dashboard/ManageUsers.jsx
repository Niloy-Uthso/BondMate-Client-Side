import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const ManageUsers = () => {
  const axiosSecure = useAxiosSecure();
  const [users, setUsers] = useState([]);
  const [premiumRequests, setPremiumRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Load all users + biodata details + premium requests
  const fetchUsers = async () => {
    try {
      const [usersRes, biodatasRes, premiumReqsRes] = await Promise.all([
        axiosSecure.get("/users"),
        axiosSecure.get("/biodatas"),
        axiosSecure.get("/premium-requests"),
      ]);

      const biodatas = biodatasRes.data;
      const premiumReqs = premiumReqsRes.data;

      setPremiumRequests(premiumReqs);

      // Merge user with biodata + mark if has requested premium
      const merged = usersRes.data.map((user) => {
        const biodata = biodatas.find((b) => b.email === user.email);
        const hasRequested = premiumReqs.find((req) => req.email === user.email);
        return {
          ...user,
          name: biodata ? biodata.name : "N/A",
          requestedPremium: !!hasRequested,
        };
      });

      setUsers(merged);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Make Admin
  const handleMakeAdmin = async (email) => {
    try {
      await axiosSecure.patch(`/users/${email}/role`, { role: "admin" });
      await axiosSecure.patch(`/biodatas/${email}/role`, { role: "admin" });

      Swal.fire("Updated!", "User promoted to admin.", "success");
      fetchUsers();
    } catch {
      Swal.fire("Error", "Failed to update.", "error");
    }
  };

  // Make Premium & remove request
  const handleMakePremium = async (email) => {
    try {
      // ✅ 1) Update premiumRole in both collections
      await axiosSecure.patch(`/users/${email}/premium`, { premiumRole: "yes" });
      await axiosSecure.patch(`/biodatas/${email}/premium`, { premiumRole: "yes" });

      // ✅ 2) Remove from premiumrequest collection
      await axiosSecure.delete(`/premium-requests/${email}`);

      Swal.fire("User biodata upgraded to premium,", "Successully!!!");

      fetchUsers();
    } catch {
      Swal.fire("Error", "Failed to update.", "error");
    }
  };

  // Filtered by search
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 overflow-x-auto mt-12">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-red-600">
        Manage Users
      </h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name..."
        className="border px-4 py-2 mb-4 w-full max-w-xs rounded"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Table */}
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2 text-left">Name</th>
            <th className="border p-2 text-left">Email</th>
            <th className="border p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user._id} className="hover:bg-gray-50">
              <td className="border p-2">{user.name}</td>
              <td className="border p-2">{user.email}</td>
              <td className="border p-2 space-x-2">
                {user.role !== "admin" && (
                  <button
                    onClick={() => handleMakeAdmin(user.email)}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
                  >
                    Make Admin
                  </button>
                )}

                  {user.role === "admin" && (
                  <button
                    
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
                  >
                     Admin
                  </button>
                )}

                {user.requestedPremium && user.premiumRole !== "yes" && (
                  <button
                    onClick={() => handleMakePremium(user.email)}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                  >
                    Make Premium
                  </button>
                )}
              </td>
            </tr>
          ))}
          {filteredUsers.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center p-4 text-gray-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
