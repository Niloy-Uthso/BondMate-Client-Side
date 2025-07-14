import React, { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { ClipLoader } from "react-spinners";

const MyContactRequest = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load requestedbio IDs + biodata details
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const userRes = await axiosSecure.get(`/users/${user.email}`);
        const requestedBioIds = userRes.data.requestedbio;

        if (!requestedBioIds.length) {
          setRequests([]);
          setLoading(false);
          return;
        }

        const biodataRes = await axiosSecure.get(
          `/biodata-by-ids?ids=${requestedBioIds.join(",")}`
        );
        const biodatas = biodataRes.data;

        setRequests(biodatas);
      } catch (err) {
        console.error("Failed to load requests:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchRequests();
    }
  }, [user?.email, axiosSecure]);

  const handleDelete = async (biodataId) => {
    const result = await Swal.fire({
      title: "Delete Request?",
      text: "Are you sure you want to delete this request?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it",
    });

    if (result.isConfirmed) {
      try {
        // 1️⃣ Remove biodataId from requestedbio array
        await axiosSecure.patch(`/users/${user.email}/requestedbio/remove`, {
          biodataId,
        });

        // 2️⃣ Remove contact request entry
        await axiosSecure.delete(
          `/contact-requests/user/${user.email}/biodata/${biodataId}`
        );

        // 3️⃣ Update UI
        setRequests((prev) =>
          prev.filter((req) => req.biodataId !== biodataId)
        );

        Swal.fire("Deleted!", "Your request has been deleted.", "success");
      } catch {
        Swal.fire("Error", "Failed to delete.", "error");
      }
    }
  };

  if (loading) {  return (
    <div className="h-screen flex justify-center items-center bg-black">
      <ClipLoader color="#ba1676" size={50} />
    </div>
  );}

  if (requests.length === 0) {
    return (
      <p className="text-center mt-12 text-gray-600">
        You have not requested any biodata contacts yet.
      </p>
    );
  }

  return (
    <div className="p-6 overflow-x-auto mt-12">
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
          {requests.map((req) => {
            const hasAccess = req.whoHasContactAccess.includes(user.email);
            return (
              <tr key={req._id} className="hover:bg-gray-50">
                <td className="border p-2">{req.name}</td>
                <td className="border p-2">{req.biodataId}</td>
                <td className="border p-2">
                  {hasAccess ? (
                    <span className="text-green-600 font-semibold">
                      Approved
                    </span>
                  ) : (
                    <span className="text-yellow-600 font-semibold">
                      Pending
                    </span>
                  )}
                </td>
                <td className="border p-2">{hasAccess ? req.mobile : "N/A"}</td>
                <td className="border p-2">{hasAccess ? req.email : "N/A"}</td>
                <td className="border p-2">
                  <button
                    onClick={() => handleDelete(req.biodataId)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default MyContactRequest;
