import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";

const EditBiodata = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Check if user already has biodata
  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/biodata/${user.email}`, {
          headers: {
            authorization: `Bearer ${localStorage.getItem("access-token")}`,
          },
        })
        .then((res) => {
          if (res.data) {
            setIsEditing(true);
            reset(res.data); // Pre-fill form
          }
        })
        .catch(() => {
          setIsEditing(false);
        });
    }
  }, [user, axiosSecure, reset]);

  const onSubmit = async (data) => {
    try {
      if (isEditing) {
        // Block creating duplicate
        toast.error("Biodata already exists. You can only edit it.");
        return;
      }

      const res = await axiosSecure.post("/biodata", {
        ...data,
        email: user?.email,
      }, {
        headers: {
          authorization: `Bearer ${localStorage.getItem("access-token")}`,
        },
      });

      if (res.data.insertedId) {
        toast.success("Biodata created successfully!");
        setIsEditing(true);
      } else {
        toast.error("Failed to create biodata.");
      }
    } catch (err) {
      toast.error("Something went wrong.");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold text-center mb-6 text-red-600">
        {isEditing ? "Edit Your Biodata (Already Created)" : "Create Your Biodata"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* ... keep all the existing form fields as you have already written ... */}

 {/* Biodata Type */}
        <div>
          <label className="block mb-1 font-medium">Biodata Type</label>
          <select {...register("biodataType", { required: true })} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        {/* Name */}
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input {...register("name", { required: true })} className="w-full border p-2 rounded" />
        </div>

        {/* Profile Image Link */}
        <div>
          <label className="block mb-1 font-medium">Profile Image URL</label>
          <input {...register("image")} className="w-full border p-2 rounded" />
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block mb-1 font-medium">Date of Birth</label>
          <input type="date" {...register("dob", { required: true })} className="w-full border p-2 rounded" />
        </div>

        {/* Height */}
        <div>
          <label className="block mb-1 font-medium">Height</label>
          <select {...register("height", { required: true })} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="5'0">5'0</option>
            <option value="5'5">5'5</option>
            <option value="6'0">6'0</option>
          </select>
        </div>

        {/* Weight */}
        <div>
          <label className="block mb-1 font-medium">Weight (kg)</label>
          <select {...register("weight", { required: true })} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="50">50</option>
            <option value="60">60</option>
            <option value="70">70</option>
          </select>
        </div>

        {/* Age */}
        <div>
          <label className="block mb-1 font-medium">Age</label>
          <input type="number" {...register("age", { required: true })} className="w-full border p-2 rounded" />
        </div>

        {/* Occupation */}
        <div>
          <label className="block mb-1 font-medium">Occupation</label>
          <select {...register("occupation", { required: true })} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="Student">Student</option>
            <option value="Job">Job</option>
            <option value="Housewife">Housewife</option>
          </select>
        </div>

        {/* Race */}
        <div>
          <label className="block mb-1 font-medium">Race (Skin Color)</label>
          <select {...register("race", { required: true })} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="Fair">Fair</option>
            <option value="Dark">Dark</option>
            <option value="Medium">Medium</option>
          </select>
        </div>

        {/* Parents */}
        <div>
          <label className="block mb-1 font-medium">Father's Name</label>
          <input {...register("fatherName", { required: true })} className="w-full border p-2 rounded" />
        </div>
        <div>
          <label className="block mb-1 font-medium">Mother's Name</label>
          <input {...register("motherName", { required: true })} className="w-full border p-2 rounded" />
        </div>

        {/* Divisions */}
        <div>
          <label className="block mb-1 font-medium">Permanent Division</label>
          <select {...register("permanentDivision", { required: true })} className="w-full border p-2 rounded">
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
          <select {...register("presentDivision", { required: true })} className="w-full border p-2 rounded">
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

        {/* Expected Partner Info */}
        <div>
          <label className="block mb-1 font-medium">Expected Partner Age</label>
          <input type="number" {...register("partnerAge", { required: true })} className="w-full border p-2 rounded" />
        </div>
        <div>
          <label className="block mb-1 font-medium">Expected Partner Height</label>
          <select {...register("partnerHeight", { required: true })} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="5'0">5'0</option>
            <option value="5'5">5'5</option>
            <option value="6'0">6'0</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-medium">Expected Partner Weight</label>
          <select {...register("partnerWeight", { required: true })} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="50">50</option>
            <option value="60">60</option>
            <option value="70">70</option>
          </select>
        </div>

        {/* Contact Info */}
        <div>
          <label className="block mb-1 font-medium">Contact Email</label>
          <input value={user?.email} readOnly className="w-full border p-2 rounded bg-gray-100" />
        </div>
        <div>
          <label className="block mb-1 font-medium">Mobile Number</label>
          <input {...register("mobile", { required: true })} className="w-full border p-2 rounded" />
        </div>

        {/* Submit Button */}
        <div className="col-span-1 md:col-span-2">
          <button
            type="submit"
            className={`bg-${isEditing ? "gray" : "red"}-600 hover:bg-${isEditing ? "gray" : "red"}-700 text-white w-full py-2 rounded font-semibold transition`}
            disabled={isEditing}
          >
            {isEditing ? "Already Created — Go to Edit" : "Save & Publish Now"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBiodata;
