import React, { useEffect, useState } from "react";
import axios from "axios";
import Modal from "react-modal";
import useAxiosSecure from "../../hooks/useAxiosSecure";

Modal.setAppElement("#root");

const AdminSuccessStories = () => {
  const [stories, setStories] = useState([]);
  const [selectedStory, setSelectedStory] = useState(null);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    axiosSecure.get("/successstories").then((res) => {
      setStories(res.data);
    });
  }, [axiosSecure]);

  const openModal = (story) => {
    setSelectedStory(story);
  };

  const closeModal = () => {
    setSelectedStory(null);
  };

  return (
    <div className="p-6 md:p-10 mt-12">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-red-600">Success Stories</h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Male Biodata ID</th>
              <th className="border px-4 py-2">Female Biodata ID</th>
              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {stories.map((story) => (
              <tr key={story._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{story.selfBiodataId}</td>
                <td className="border px-4 py-2">{story.partnerBiodataId}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => openModal(story)}
                    className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                  >
                    View Story
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      <Modal
        isOpen={!!selectedStory}
        onRequestClose={closeModal}
        contentLabel="Success Story"
        className="relative w-[90%] md:w-[600px] max-h-[90vh] overflow-y-auto bg-white p-6 rounded-lg shadow-lg mx-auto mt-10"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-50"
      >
        {selectedStory && (
          <div>
            {/* Close X button */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
              aria-label="Close"
            >
              &times;
            </button>

            <img
              src={selectedStory.coupleImage}
              alt="Couple"
              className="w-32 h-24 md:h-32 object-cover rounded mb-4"
            />
             {/* w-32 h-32 rounded-full object-cover border mb-4 */}
            <h3 className="text-xl font-semibold mb-2">
              Biodata {selectedStory.selfBiodataId} & {selectedStory.partnerBiodataId}
            </h3>

            <p className="text-gray-700 mb-4">{selectedStory.story}</p>

            <div className="flex justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminSuccessStories;
