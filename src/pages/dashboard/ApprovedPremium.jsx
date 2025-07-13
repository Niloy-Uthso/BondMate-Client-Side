import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const ApprovedPremium = () => {
  const axiosSecure = useAxiosSecure();
  const [requests, setRequests] = useState([]);

  const fetchPremiumRequests = async () => {
    try {
      const res = await axiosSecure.get("/premium-requests");
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPremiumRequests();
  }, []);

  const handleMakePremium = async (email) => {
    try {
      // ✅ 1) Update premiumRole in both collections
      await axiosSecure.patch(`/users/${email}/premium`, { premiumRole: "yes" });
      await axiosSecure.patch(`/biodatas/${email}/premium`, { premiumRole: "yes" });

      // ✅ 2) Remove request from premiumrequest collection
      await axiosSecure.delete(`/premium-requests/${email}`);

      Swal.fire("Success!", "User biodata upgraded to premium.", "success");
      fetchPremiumRequests();
    } catch {
      Swal.fire("Error", "Failed to update.", "error");
    }
  };

  return (
    <div className="p-6 overflow-x-auto mt-12">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-red-600">
        Approved Premium Requests
      </h2>

      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2 text-left">Name</th>
            <th className="border p-2 text-left">Email</th>
            <th className="border p-2 text-left">Biodata ID</th>
            <th className="border p-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((req) => (
            <tr key={req._id} className="hover:bg-gray-50">
              <td className="border p-2">{req.name}</td>
              <td className="border p-2">{req.email}</td>
              <td className="border p-2">{req.biodataId}</td>
              <td className="border p-2">
                <button
                  onClick={() => handleMakePremium(req.email)}
                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                >
                  Make Premium
                </button>
              </td>
            </tr>
          ))}
          {requests.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                No pending premium requests.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ApprovedPremium;
