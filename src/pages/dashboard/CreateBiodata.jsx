import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { ClipLoader } from "react-spinners";

const CreateBiodata = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [hasBiodata, setHasBiodata] = useState(null); // null: loading, false: no biodata, true: biodata exists

  // Fetch if user already has biodata
  useEffect(() => {
    if (!user?.email) return;

    const fetchBiodata = async () => {
      try {
        const res = await axiosSecure.get(`/biodata-by-email?email=${user.email}`);
        if (res.data) {
          setHasBiodata(true);
        } else {
          setHasBiodata(false);
        }
      } catch (error) {
        if (error.response && error.response.status === 404) {
          setHasBiodata(false); // No biodata found
        } else {
          console.error("Error checking biodata:", error);
          // toast.error("Failed to check biodata status.");
          setHasBiodata(false); // fallback to show form
        }
      }
    };

    fetchBiodata();
  }, [user, axiosSecure]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await axiosSecure.post("/biodata", {
        ...data,
        email: user?.email,
        role: "normal",
        premiumRole:"no",
         whoHasContactAccess: []
      });

      if (res.data.insertedId) {
       Swal.fire({
  icon: "success",
  title: "Success!",
  text: "Biodata created successfully!",
  confirmButtonColor: "#3085d6",
});

        setHasBiodata(true); // Show message after creation
        queryClient.invalidateQueries({
          queryKey: ['biodata-status', user?.email],
        });
      } else {
        toast.error("Failed to create biodata.");
      }
    } catch (err) {
      toast.error("Something went wrong.");
    }
  };

  if (hasBiodata === null) {
    // Still loading biodata status
   return (
    <div className="h-screen flex justify-center items-center bg-black">
      <ClipLoader color="#ba1676" size={50} />
    </div>
  );
  }

  if (hasBiodata) {
    // Biodata already exists — show message
    return (
      <div className="p-6 max-w-4xl mx-auto bg-white rounded shadow text-center mt-12">
        <h2 className="text-2xl font-semibold text-red-600 mb-4">You have already created your biodata!</h2>
        <p>If you want to make changes, please use the edit biodata section.</p>
      </div>
    );
  }

  // If no biodata, show the form
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold text-center mb-6 text-red-600">
        Create Your Biodata
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Your form fields here, same as before */}
      <div>
          <label className="block mb-1 font-medium">Biodata Type</label>
          <select {...register("biodataType", { required: true })} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input {...register("name", { required: true })} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Profile Image URL</label>
          <input {...register("image")} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Date of Birth</label>
          <input type="date" {...register("dob", { required: true })} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Height</label>
          <input {...register("height", { required: true })} placeholder="for example 5'5" className="w-full border p-2 rounded"/>
            {/* <option value="">Select</option>
            <option value="5'0">5'0</option>
            <option value="5'5">5'5</option>
            <option value="6'0">6'0</option>
          </select> */}
        </div>

        <div>
          <label className="block mb-1 font-medium">Weight (kg)</label>
          <input {...register("weight", { required: true })} className="w-full border p-2 rounded"/>
            {/* <option value="">Select</option>
            <option value="50">50</option>
            <option value="60">60</option>
            <option value="70">70</option>
          </select> */}
        </div>

        <div>
          <label className="block mb-1 font-medium">Age</label>
          <input type="number" {...register("age", { required: true })} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Occupation</label>
          <input {...register("occupation", { required: true })} className="w-full border p-2 rounded"/>
             
        </div>

        <div>
          <label className="block mb-1 font-medium">Race (Skin Color)</label>
          <select {...register("race", { required: true })} className="w-full border p-2 rounded">
            <option value="">Select</option>
            <option value="Fair">Fair</option>
            <option value="Dark">Dark</option>
            <option value="Medium">Medium</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Father's Name</label>
          <input {...register("fatherName", { required: true })} className="w-full border p-2 rounded" />
        </div>
        <div>
          <label className="block mb-1 font-medium">Mother's Name</label>
          <input {...register("motherName", { required: true })} className="w-full border p-2 rounded" />
        </div>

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

        <div>
          <label className="block mb-1 font-medium">Expected Partner Age</label>
          <input type="number" {...register("partnerAge", { required: true })} className="w-full border p-2 rounded" />
        </div>
        <div>
          <label className="block mb-1 font-medium">Expected Partner Height</label>
          <input {...register("partnerHeight", { required: true })} className="w-full border p-2 rounded"/>
            {/* <option value="">Select</option>
            <option value="5'0">5'0</option>
            <option value="5'5">5'5</option>
            <option value="6'0">6'0</option> */}
          {/* </select> */}
        </div>
        <div>
          <label className="block mb-1 font-medium">Expected Partner Weight</label>
          <input {...register("partnerWeight", { required: true })} className="w-full border p-2 rounded"/>
            {/* <option value="">Select</option>
            <option value="50">50</option>
            <option value="60">60</option>
            <option value="70">70</option>
          </select> */}
        </div>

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
            className="bg-red-600 hover:bg-red-700 text-white w-full py-2 rounded font-semibold transition"
          >
            Save & Publish Now
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBiodata;
