import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { ClipLoader } from "react-spinners";

const EditBiodata = () => {
  const { user ,loading} = useAuth();
  const axiosSecure = useAxiosSecure();
  const [biodata, setBiodata] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // ✅ Fetch biodata once on mount
  useEffect(() => {
  if (!user?.email || loading) return;

  const fetchBiodata = async () => {
    try {
      const res = await axiosSecure.get(`/biodata-by-email?email=${user.email}`);
      setBiodata(res.data);
    } catch (error) {
      // toast.error("Failed to load biodata");
    }
  };

  fetchBiodata();
}, [user?.email, loading, axiosSecure]);


  const onSubmit = async (data) => {
    try {
      const res = await axiosSecure.patch(`/biodata/${biodata._id}`, data);
      if (res.data.modifiedCount > 0) {
        toast.success("Biodata updated successfully!");
      } else {
        toast.error("No changes were made.");
      }
    } catch (error) {
      toast.error("Update failed.");
    }
  };

  if (!biodata) {
     return  (
      <div className="p-6 max-w-4xl mx-auto bg-white rounded shadow text-center mt-12">
        <h2 className="text-2xl font-semibold text-red-600 mb-4">You have not created your biodata!</h2>
        <p>If you want to make your biodata, please use the create biodata section.</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto mt-12">
      <h2 className="text-2xl font-semibold text-center mb-6 text-red-600">
        Edit Your Biodata
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Gender */}
        <div>
          <label className="block mb-1 font-medium">Biodata Type</label>
          <select {...register("biodataType")} defaultValue={biodata.biodataType} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        {/* Name */}
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input {...register("name")} defaultValue={biodata.name} className="w-full border p-2 rounded" />
        </div>

        {/* Image */}
        <div>
          <label className="block mb-1 font-medium">Profile Image URL</label>
          <input {...register("image")} defaultValue={biodata.image} className="w-full border p-2 rounded" />
        </div>

        {/* DOB */}
        <div>
          <label className="block mb-1 font-medium">Date of Birth</label>
          <input type="date" {...register("dob")} defaultValue={biodata.dob} className="w-full border p-2 rounded" />
        </div>

        {/* Height */}
        <div>
          <label className="block mb-1 font-medium">Height</label>
          <input {...register("height")} defaultValue={biodata.height} className="w-full border p-2 rounded"/>
            {/* <option value="">Select</option>
            <option value="5'0">5'0</option>
            <option value="5'5">5'5</option>
            <option value="6'0">6'0</option>
          </select> */}
        </div>

        {/* Weight */}
        <div>
          <label className="block mb-1 font-medium">Weight</label>
          <input {...register("weight")} defaultValue={biodata.weight} className="w-full border p-2 rounded"/>
            {/* <option value="">Select</option>
            <option value="50">50</option>
            <option value="60">60</option>
            <option value="70">70</option>
          </select> */}
        </div>

        {/* Age */}
        <div>
          <label className="block mb-1 font-medium">Age</label>
          <input type="number" {...register("age")} defaultValue={biodata.age} className="w-full border p-2 rounded" />
        </div>

        {/* Occupation */}
        <div>
          <label className="block mb-1 font-medium">Occupation</label>
          <input {...register("occupation")} defaultValue={biodata.occupation} className="w-full border p-2 rounded"/>
            {/* <option value="">Select</option>
            <option value="Student">Student</option>
            <option value="Job">Job</option>
            <option value="Housewife">Housewife</option>
          </select> */}
        </div>

        {/* Race */}
        <div>
          <label className="block mb-1 font-medium">Race (Skin Color)</label>
          <select {...register("race")} defaultValue={biodata.race} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="Fair">Fair</option>
            <option value="Dark">Dark</option>
            <option value="Medium">Medium</option>
          </select>
        </div>

        {/* Parents */}
        <div>
          <label className="block mb-1 font-medium">Father's Name</label>
          <input {...register("fatherName")} defaultValue={biodata.fatherName} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Mother's Name</label>
          <input {...register("motherName")} defaultValue={biodata.motherName} className="w-full border p-2 rounded" />
        </div>

        {/* Division */}
        <div>
          <label className="block mb-1 font-medium">Permanent Division</label>
          <select {...register("permanentDivision")} defaultValue={biodata.permanentDivision} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="Dhaka">Dhaka</option>
            <option value="Chattagram">Chattagram</option>
            <option value="Rangpur">Rangpur</option>
            <option value="Barisal">Barisal</option>
            <option value="Khulna">Khulna</option>
            <option value="Mymensingh">Mymensingh</option>
            <option value="Sylhet">Sylhet</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Present Division</label>
          <select {...register("presentDivision")} defaultValue={biodata.presentDivision} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="Dhaka">Dhaka</option>
            <option value="Chattagram">Chattagram</option>
            <option value="Rangpur">Rangpur</option>
            <option value="Barisal">Barisal</option>
            <option value="Khulna">Khulna</option>
            <option value="Mymensingh">Mymensingh</option>
            <option value="Sylhet">Sylhet</option>
          </select>
        </div>

        {/* Partner Preferences */}
        <div>
          <label className="block mb-1 font-medium">Expected Partner Age</label>
          <input type="number" {...register("partnerAge")} defaultValue={biodata.partnerAge} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Expected Partner Height</label>
          <input {...register("partnerHeight")} defaultValue={biodata.partnerHeight} className="w-full border p-2 rounded"/>
            {/* <option value="">Select</option>
            <option value="5'0">5'0</option>
            <option value="5'5">5'5</option>
            <option value="6'0">6'0</option>
          </select> */}
        </div>

        <div>
          <label className="block mb-1 font-medium">Expected Partner Weight</label>
          <input {...register("partnerWeight")} defaultValue={biodata.partnerWeight} className="w-full border p-2 rounded"/>
            {/* <option value="">Select</option>
            <option value="50">50</option>
            <option value="60">60</option>
            <option value="70">70</option>
          </select> */}
        </div>

        <div>
          <label className="block mb-1 font-medium">Mobile Number</label>
          <input {...register("mobile")} defaultValue={biodata.mobile} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Contact Email</label>
          <input value={user?.email} readOnly className="w-full border p-2 rounded bg-gray-100" />
        </div>

        <div className="col-span-2">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded font-semibold transition"
          >
            Update Biodata
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBiodata;
