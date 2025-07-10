import React, { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const MyContactRequest = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axiosSecure.get(`/contact-requests/${user.email}`);
        setRequests(res.data);
      } catch (err) {
        console.error("Failed to load contact requests:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchRequests();
    }
  }, [user, axiosSecure]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Request?",
      text: "Are you sure you want to delete this contact request?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.delete(`/contact-requests/${id}`);
        if (res.data.deletedCount > 0) {
          setRequests((prev) => prev.filter((req) => req._id !== id));
          Swal.fire("Deleted!", "Contact request deleted.", "success");
        }
      } catch {
        Swal.fire("Error", "Failed to delete contact request.", "error");
      }
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  if (requests.length === 0) {
    return (
      <p className="text-center mt-10 text-gray-600">
        No contact requests yet.
      </p>
    );
  }

  return (
    <div className="p-6 overflow-x-auto">
      <h2 className="text-2xl font-bold mb-6 text-red-600">
        My Contact Requests
      </h2>

      <table className="min-w-full border border-gray-300 text-sm sm:text-base">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2 text-left">Name</th>
            <th className="border p-2 text-left">Biodata ID</th>
            <th className="border p-2 text-left">Status</th>
            <th className="border p-2 text-left">Mobile No</th>
            <th className="border p-2 text-left">Email</th>
            <th className="border p-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((req) => (
            <tr key={req._id} className="hover:bg-gray-50">
              <td className="border p-2">{req.requestedbioname}</td>
              <td className="border p-2">{req.biodataId}</td>
              <td className="border p-2">
                {req.status === "approved" ? (
                  <span className="text-green-600 font-semibold">
                    Approved
                  </span>
                ) : (
                  <span className="text-yellow-600 font-semibold">
                    Pending
                  </span>
                )}
              </td>
              <td className="border p-2">
                {req.status === "approved" ? req.mobileNo : "N/A"}
              </td>
              <td className="border p-2">
                {req.status === "approved" ? req.contactEmail : "N/A"}
              </td>
              <td className="border p-2">
                <button
                  onClick={() => handleDelete(req._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyContactRequest;
