import React, { useState } from "react";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Rating from "react-rating";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar as solidStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";

const GotMarried = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { register, handleSubmit, reset } = useForm();

  const [rating, setRating] = useState(0);

  const onSubmit = async (data) => {
    if (rating === 0) {
      toast.error("Please give a rating!");
      return;
    }

    const payload = {
      ...data,
      rating,
      userEmail: user.email,
    };

    try {
      await axiosSecure.post("/successstory", payload);
      toast.success("Your success story has been submitted! 🎉");
      reset();
      setRating(0);
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit success story.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded my-10">
      <h2 className="text-2xl font-bold text-center mb-6 text-red-600">
        Share Your Success Story 💍
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Your Biodata ID</label>
          <input
            type="number"
            {...register("selfBiodataId", { required: true })}
            placeholder="e.g. 1"
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Partner Biodata ID</label>
          <input
            type="number"
            {...register("partnerBiodataId", { required: true })}
            placeholder="e.g. 3"
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Couple Image Link</label>
          <input
            type="url"
            {...register("coupleImage", { required: true })}
            placeholder="https://imageurl.com"
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Marriage Date</label>
          <input
            type="date"
            {...register("marriageDate", { required: true })}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Your Story</label>
          <textarea
            {...register("story", { required: true })}
            placeholder="Share your experience..."
            rows="4"
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="flex items-center">
          <label className="block mb-1 font-medium">Your Rating:</label>
          <Rating
            className="ml-2"
            initialRating={rating}
            onChange={(rate) => setRating(rate)}
            emptySymbol={
              <FontAwesomeIcon icon={regularStar} className="text-2xl text-gray-400" />
            }
            fullSymbol={
              <FontAwesomeIcon icon={solidStar} className="text-2xl text-yellow-400" />
            }
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Submit Story
        </button>
      </form>
    </div>
  );
};

export default GotMarried;
