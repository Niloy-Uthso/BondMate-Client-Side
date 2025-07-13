import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const ApprovedContactRequest = () => {
  const axiosSecure = useAxiosSecure();
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    const res = await axiosSecure.get("/contactrequests");
    setRequests(res.data);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleApprove = async (requestId) => {
    const confirm = await Swal.fire({
      title: "Approve Contact Request?",
      text: "Are you sure you want to approve this request?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, approve it!",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await axiosSecure.patch(`/contactrequest/approve/${requestId}`);
        if (res.data.success) {
          Swal.fire("Approved!", "User now has contact access.", "success");
          fetchRequests(); // Refresh list
        } else {
          Swal.fire("Failed", "Something went wrong.", "error");
        }
      } catch {
        Swal.fire("Error", "Something went wrong.", "error");
      }
    }
  };

  return (
    <div className="p-6 overflow-x-auto mt-12">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-red-600">
        Approved Contact Requests
      </h2>

      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2 text-left">Requested Bio Name</th>
            <th className="border p-2 text-left">Seekers Email</th>
            <th className="border p-2 text-left">Requested Bio ID</th>
            <th className="border p-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((req) => (
            <tr key={req._id} className="hover:bg-gray-50">
              <td className="border p-2">{req.requestedbioname}</td>
              <td className="border p-2">{req.userEmail}</td>
              <td className="border p-2">{req.biodataId}</td>
              <td className="border p-2">
                <button
                  onClick={() => handleApprove(req._id)}
                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                >
                  Approve
                </button>
              </td>
            </tr>
          ))}
          {requests.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                No pending requests.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ApprovedContactRequest;
