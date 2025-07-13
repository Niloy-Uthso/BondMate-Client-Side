import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../hooks/useAxiosSecure";
import useAuth from "../hooks/useAuth";

const BiodataDetails = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const { id } = useParams();

  const [biodata, setBiodata] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [canViewContact, setCanViewContact] = useState(false);
  const [isOwner, setIsOwner] = useState(false);

  // Fetch user role & premiumRole to determine if they can see contact info
  useEffect(() => {
     setCanViewContact(false);
  setIsOwner(false);
    const checkAccess = async () => {
      if (!user?.email) return;

      try {
        const userRes = await axiosSecure.get(`/user-role?email=${user.email}`);
        const userRole = userRes.data.role;
        const userPremiumRole = userRes.data.premiumRole;

        if (id) {
          const bioRes = await axiosSecure.get(`/biodata/${id}`);
          const bio = bioRes.data;
          setBiodata(bio);

          // If the user owns this biodata
          if (bio.email === user.email) {
            setIsOwner(true);
            setCanViewContact(true); // owner always can see
            // return;
          }
     
          // If admin or premium
          if (userRole === "admin" || userPremiumRole === "yes") {
            setCanViewContact(true);
            // return;
          }

          // If user is in whoHasContactAccess
          if (bio.whoHasContactAccess?.includes(user.email)) {
            setCanViewContact(true);
          }

          // Get similar biodatas
          const similarRes = await axiosSecure.get(
            `/similarbiodatas?type=${bio.biodataType}&exclude=${id}&limit=3`
          );
          setSimilar(similarRes.data);
        }
      } catch (err) {
        console.error(err);
      }
    };

    checkAccess();
  }, [user?.email, id, axiosSecure]);

  const handleAddToFavourites = async () => {
    try {
      const response = await axiosSecure.patch("/users/add-favourite", {
        email: user.email,
        biodataId: biodata.biodataId,
      });

      if (response.data.modifiedCount > 0) {
        Swal.fire("Added!", "Biodata added to your favourites.", "success");
      }
    } catch (error) {
      Swal.fire("Error", "Failed to add favourite.", "error");
    }
  };

  const handleRequestContact = () => {
    navigate(`/checkout/${biodata._id}`);
  };

  if (!biodata) 
    
    return <p className="text-center mt-8">Loading biodata...</p>;

  return (
    <div className="max-w-4xl my-5 mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-semibold text-red-600 mb-4 text-center">
        {biodata.name}'s Biodata
      </h2>

      <div className="grid md:grid-cols-2 gap-4 text-sm">
        <img
          src={biodata.image}
          alt="Profile"
          className="w-40 h-40 rounded object-cover border"
        />
        <div><strong>Biodata Type:</strong> {biodata.biodataType}</div>
        <div><strong>Date of Birth:</strong> {biodata.dob}</div>
        <div><strong>Height:</strong> {biodata.height}</div>
        <div><strong>Weight:</strong> {biodata.weight}</div>
        <div><strong>Age:</strong> {biodata.age}</div>
        <div><strong>Occupation:</strong> {biodata.occupation}</div>
        <div><strong>Race:</strong> {biodata.race}</div>
        <div><strong>Father's Name:</strong> {biodata.fatherName}</div>
        <div><strong>Mother's Name:</strong> {biodata.motherName}</div>
        <div><strong>Permanent Division:</strong> {biodata.permanentDivision}</div>
        <div><strong>Present Division:</strong> {biodata.presentDivision}</div>
        <div><strong>Expected Partner Age:</strong> {biodata.partnerAge}</div>
        <div><strong>Expected Partner Height:</strong> {biodata.partnerHeight}</div>
        <div><strong>Expected Partner Weight:</strong> {biodata.partnerWeight}</div>

        {canViewContact ? (
          <>
            <div><strong>Contact Email:</strong> {biodata.email}</div>
            <div><strong>Mobile:</strong> {biodata.mobile}</div>
          </>
        ) : (
          <div className="text-red-500 italic col-span-2">
            *You do not have access to contact information
          </div>
        )}
      </div>

      {!isOwner && (
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <button
            onClick={handleAddToFavourites}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Add to Favourites
          </button>

          {!canViewContact && (
            <button
              onClick={handleRequestContact}
              className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
            >
              Request Contact Information
            </button>
          )}
        </div>
      )}

      {isOwner && (
        <div className="mt-6 text-green-600 font-semibold">
          This is your own biodata.
        </div>
      )}

      {/* Similar biodata section */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">Similar Biodatas</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {similar.map((s) => (
            <div key={s._id} className="border rounded p-4 text-center">
              <img
                src={s.image}
                alt={s.name}
                className="w-24 h-24 rounded-full mx-auto object-cover mb-2"
              />
              <h4 className="font-medium">{s.name}</h4>
              <p><strong>ID:</strong> {s.biodataId}</p>
              <p><strong>Age:</strong> {s.age}</p>
              <p><strong>Division:</strong> {s.permanentDivision}</p>
              <button
                onClick={() => navigate(`/biodata-details/${s._id}`)}
                className="mt-2 bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BiodataDetails;
