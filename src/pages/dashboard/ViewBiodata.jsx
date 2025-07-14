import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import { ClipLoader } from "react-spinners";

const ViewBiodata = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [biodata, setBiodata] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBiodata = async () => {
      setLoading(true);
      try {
        const res = await axiosSecure.get(`/biodata-by-email?email=${user?.email}`);
        
        setBiodata(res.data || null);
      } catch (err) {
        console.error("Failed to load biodata", err);
        setBiodata(null);
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchBiodata();
    }
  }, [user?.email, axiosSecure]);

  const handleMakePremiumRequest = async () => {
  const result = await Swal.fire({
    title: "Make Premium?",
    text: "Are you sure you want to request premium status?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Yes, request premium!",
  });

  if (result.isConfirmed) {
    try {
      const res = await axiosSecure.post("/premium-request", {
        name: biodata.name,
        email: biodata.email,
        biodataId: biodata.biodataId
      });

      if (res.data.alreadyRequested) {
        Swal.fire(
          "Already Requested!",
          "You have already requested premium. Please wait for admin approval.",
          "info"
        );
      } else if (res.data.insertedId) {
        Swal.fire(
          "Requested!",
          "Your request for premium has been sent.",
          "success"
        );
      } else {
        Swal.fire("Failed", "Something went wrong.", "error");
      }

    } catch (err) {
      console.error(err);
      Swal.fire("Failed", "Server error. Try again later.", "error");
    }
  }
};

  const handleDeleteBiodata = async () => {
    const result = await Swal.fire({
      title: "Delete Biodata?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.delete(`/biodata/${biodata._id}`);
        if (res.data.deletedCount > 0) {
          Swal.fire("Deleted!", "Your biodata has been deleted.", "success");
          setBiodata(null); // Clear UI after deletion
        }
      } catch (err) {
        Swal.fire("Failed", "Could not delete biodata.", "error");
      }
    }
  };

  // UI States
  if (loading)  {
     return (
    <div className="h-screen flex justify-center items-center bg-black">
      <ClipLoader color="#ba1676" size={50} />
    </div>
  );
  }

  if (!biodata) {
    return (
      <div className="p-6 max-w-2xl mx-auto bg-white rounded shadow text-center mt-12">
        <h2 className="text-2xl font-semibold text-red-600 mb-4">No Biodata Found</h2>
        <p>You haven’t created a biodata yet. Please go to the "Create Biodata" section to create one.</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow rounded mt-12">
      <h2 className="text-2xl font-semibold text-center mb-6 text-red-600">Your Biodata</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <img src={biodata.image} alt="Profile" className="w-40 h-40 object-cover rounded border" />
        <div><strong>Biodata Type:</strong> {biodata.biodataType}</div>
        <div><strong>Name:</strong> {biodata.name}</div>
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
        <div><strong>Contact Email:</strong> {biodata.email}</div>
        <div><strong>Mobile Number:</strong> {biodata.mobile}</div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mt-8">
        <button
          onClick={handleMakePremiumRequest}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded font-semibold w-full"
        >
          Make Biodata Premium
        </button>
        <button
          onClick={handleDeleteBiodata}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-semibold w-full"
        >
          Delete Biodata
        </button>
      </div>
    </div>
  );
};

export default ViewBiodata;
