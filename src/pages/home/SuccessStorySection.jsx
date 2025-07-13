import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Rating from "react-rating";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar as solidStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";

const SuccessStorySection = () => {
  const axiosSecure = useAxiosSecure();
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const res = await axiosSecure.get("/successstories");
        setStories(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchStories();
  }, [axiosSecure]);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-red-600">
          ❤️ Successful Love Stories
        </h2>

        {stories.length === 0 ? (
          <p className="text-center">No success stories yet!</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <div
                key={story._id}
                className="bg-white p-4 rounded shadow flex flex-col items-center text-center"
              >
                <img
                  src={story.coupleImage}
                  alt="Couple"
                  className="w-32 h-32 rounded-full object-cover border mb-4"
                />

                <p className="text-sm text-gray-600 mb-2">
                  Married On:{" "}
                  {new Date(story.marriageDate).toLocaleDateString()}
                </p>

                <Rating
                  initialRating={story.rating}
                  readonly
                  emptySymbol={
                    <FontAwesomeIcon
                      icon={regularStar}
                      className="text-xl text-gray-400"
                    />
                  }
                  fullSymbol={
                    <FontAwesomeIcon
                      icon={solidStar}
                      className="text-xl text-yellow-400"
                    />
                  }
                />

                <p className="mt-4 text-gray-700">{story.story}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SuccessStorySection;
