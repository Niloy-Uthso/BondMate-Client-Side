import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";

const BiodatasPage = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    minAge: "",
    maxAge: "",
    type: "",
    division: "",
  });

  const [searchId, setSearchId] = useState("");

  // 👉 Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // ✅ Change as needed

  const { data: biodatas = [], isLoading, isError } = useQuery({
    queryKey: ["biodatas"],
    queryFn: async () => {
      const res = await axiosSecure.get("/biodatas");
      return res.data;
    },
  });

  const filtered = biodatas.filter((b) => {
    const minAgeMatch = filters.minAge ? b.age >= Number(filters.minAge) : true;
    const maxAgeMatch = filters.maxAge ? b.age <= Number(filters.maxAge) : true;
    const typeMatch = filters.type ? b.biodataType === filters.type : true;
    const divisionMatch = filters.division ? b.permanentDivision === filters.division : true;
    const idMatch = searchId ? b.biodataId === Number(searchId) : true;
    return minAgeMatch && maxAgeMatch && typeMatch && divisionMatch && idMatch;
  });

  // ✅ Calculate total pages
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  // ✅ Slice items for current page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filtered.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setCurrentPage(1); // Reset page on filter change
  };

  const handleViewProfile = (id) => {
    if (!user) {
      navigate("/login", { state: { from: location.pathname } });
    } else {
      navigate(`/biodata-details/${id}`);
    }
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (isLoading) return <p className="text-center mt-10">Loading biodatas...</p>;
  if (isError)
    return (
      <p className="text-center mt-10 text-red-600">Failed to load biodatas.</p>
    );

  return (
    <div className="flex flex-col md:flex-row p-6 max-w-7xl mx-auto gap-6">
      {/* Filter Sidebar */}
      <div className="w-full md:w-1/4 bg-white p-4 rounded shadow">
        <h3 className="text-xl font-semibold mb-4 text-red-600">
          Filter Biodatas
        </h3>

        <div className="mb-3">
          <label className="block mb-1 font-medium">Min Age</label>
          <input
            type="number"
            name="minAge"
            onChange={handleFilterChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium">Max Age</label>
          <input
            type="number"
            name="maxAge"
            onChange={handleFilterChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium">Biodata Type</label>
          <select
            name="type"
            onChange={handleFilterChange}
            className="w-full border p-2 rounded"
          >
            <option value="">All</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Division</label>
          <select
            name="division"
            onChange={handleFilterChange}
            className="w-full border p-2 rounded"
          >
            <option value="">All</option>
            <option value="Dhaka">Dhaka</option>
            <option value="Chattagram">Chattagram</option>
            <option value="Rangpur">Rangpur</option>
            <option value="Barisal">Barisal</option>
            <option value="Khulna">Khulna</option>
            <option value="Mymensingh">Mymensingh</option>
            <option value="Sylhet">Sylhet</option>
          </select>
        </div>
      </div>

      {/* Right Side: Search + Biodatas */}
      <div className="w-full md:w-3/4 flex flex-col">
        {/* Search by ID on top */}
        <div className="flex flex-col sm:flex-row sm:justify-end mb-4">
          <input
            type="number"
            placeholder="Search by Biodata ID..."
            value={searchId}
            onChange={(e) => {
              setSearchId(e.target.value);
              setCurrentPage(1);
            }}
            className="border p-2 rounded w-full sm:w-1/3"
          />
        </div>

        {/* Biodatas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentItems.map((bio) => (
            <div key={bio._id} className="bg-white p-4 rounded shadow text-center">
              <img
                src={bio.image}
                alt={bio.name}
                className="w-32 h-32 mx-auto object-cover rounded-full border mb-4"
              />
              <h4 className="text-lg font-semibold mb-1">{bio.name}</h4>
              <p className="text-sm mb-1">
                <strong>Biodata ID:</strong> {bio.biodataId}
              </p>
              <p className="text-sm mb-1">
                <strong>Type:</strong> {bio.biodataType}
              </p>
              <p className="text-sm mb-1">
                <strong>Division:</strong> {bio.permanentDivision}
              </p>
              <p className="text-sm mb-1">
                <strong>Age:</strong> {bio.age}
              </p>
              <p className="text-sm mb-2">
                <strong>Occupation:</strong> {bio.occupation}
              </p>
              <button
                onClick={() => handleViewProfile(bio._id)}
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex flex-wrap justify-center items-center gap-2 mt-8">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-3 py-1 rounded ${
                currentPage === 1 ? "bg-gray-300" : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => handlePageChange(idx + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === idx + 1
                    ? "bg-red-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {idx + 1}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-3 py-1 rounded ${
                currentPage === totalPages
                  ? "bg-gray-300"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BiodatasPage;
