import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import { ClipLoader } from "react-spinners";
 

const MyFavourites = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
const navigate = useNavigate(); 
  // Load favourites
  useEffect(() => {
    const fetchFavourites = async () => {
      try {   
        const userRes = await axiosSecure.get(`/users/${user.email}`);
        const favIds = userRes.data.favourites || [];
            console.log(favIds)
        if (favIds.length === 0) {
          setFavourites([]);
          setLoading(false);
          return;
        }

        const biodatasRes = await axiosSecure.post(`/biodatas-by-ids`, {
          ids: favIds,
        });

        setFavourites(biodatasRes.data);
      } catch (err) {
        console.error("Failed to load favourites", err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchFavourites();
    }
  }, [user, axiosSecure]);
   const handleViewDetails = (id) => {
    navigate(`/biodata-details/${id}`);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Remove Favourite?",
      text: "Are you sure you want to remove this biodata from your favourites?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, remove it",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.patch(`/users/${user.email}/remove-favourite`, {
          biodataId: id,
        });

        if (res.data.modifiedCount > 0) {
          setFavourites((prev) => prev.filter((b) => b.biodataId !== id));
          Swal.fire("Removed!", "Biodata removed from favourites.", "success");
        }
      } catch {
        Swal.fire("Error", "Failed to remove favourite.", "error");
      }
    }
  };

  if (loading) { return (
    <div className="h-screen flex justify-center items-center bg-black">
      <ClipLoader color="#ba1676" size={50} />
    </div>
  );}

  if (favourites.length === 0) {
    return (
      <p className="text-center mt-12 text-gray-600">
        No favourite biodatas added yet.
      </p>
    );
  }

  return (
    <div className="p-6 overflow-x-auto mt-12">
      <h2 className="text-2xl font-bold mb-6 text-red-600">
        My Favourite Biodatas
      </h2>

      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2 text-left">Name</th>
            <th className="border p-2 text-left">Biodata ID</th>
            <th className="border p-2 text-left">Permanent Address</th>
            <th className="border p-2 text-left">Occupation</th>
            <th className="border p-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {favourites.map((bio) => (
            <tr key={bio._id} className="hover:bg-gray-50">
              <td className="border p-2">{bio.name}</td>
              <td className="border p-2">{bio.biodataId}</td>
              <td className="border p-2">{bio.permanentDivision}</td>
              <td className="border p-2">{bio.occupation}</td>
              <td className="border p-2 flex gap-2">
                <button
                  onClick={() => handleViewDetails(bio._id)}
                  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                  Details
                </button>
                <button
                  onClick={() => handleDelete(bio.biodataId)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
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

export default MyFavourites;
