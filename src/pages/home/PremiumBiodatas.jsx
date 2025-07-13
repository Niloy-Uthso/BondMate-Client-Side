 import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
// import useAxiosSecure from "../hooks/useAxiosSecure";

const PremiumBiodatas = () => {
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const [premiumBiodatas, setPremiumBiodatas] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const fetchPremium = async () => {
      try {
        const res = await axiosSecure.get(`/premium-biodatas?sort=${sortOrder}`);
        setPremiumBiodatas(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPremium();
  }, [sortOrder, axiosSecure]);

  return (
    <div className="my-10 px-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-red-600">Premium Members</h2>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="asc">Age: Ascending</option>
          <option value="desc">Age: Descending</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {premiumBiodatas.map((bio) => (
          <div key={bio._id} className="border p-4 rounded shadow">
            <img
              src={bio.image}
              alt={bio.name}
              className="w-32 h-32 mx-auto rounded-full object-cover"
            />
            <h3 className="text-lg font-semibold mt-2 text-center">{bio.name}</h3>
            <p><strong>ID:</strong> {bio.biodataId}</p>
            <p><strong>Type:</strong> {bio.biodataType}</p>
            <p><strong>Division:</strong> {bio.permanentDivision}</p>
            <p><strong>Age:</strong> {bio.age}</p>
            <p><strong>Occupation:</strong> {bio.occupation}</p>
            <button
              onClick={() => navigate(`/biodata-details/${bio._id}`)}
              className="mt-4 block bg-red-600 text-white w-full py-2 rounded hover:bg-red-700"
            >
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PremiumBiodatas;
