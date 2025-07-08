// import { useState, useEffect } from "react";
// import { Link } from "react-router";
// import { FaUser } from "react-icons/fa";
// import { useQuery } from '@tanstack/react-query';
// import axios from "axios";

// const PremiumBiodatas = () => {
//   const [sortOrder, setSortOrder] = useState("asc");

//   const { data: biodatas = [], isLoading } = useQuery({
//     queryKey: ['premium-biodatas', sortOrder],
//     queryFn: async () => {
//       const res = await axios.get(`/api/biodatas/premium?sort=${sortOrder}`);
//       return res.data;
//     }
//   });

//   const handleSortChange = (e) => {
//     setSortOrder(e.target.value);
//   };

//   if (isLoading) return <div className="text-center py-10">Loading biodatas...</div>;

//   return (
//     <section className="max-w-7xl mx-auto px-6 py-12">
//       <div className="flex flex-col md:flex-row justify-between items-center mb-6">
//         <h2 className="text-2xl font-bold text-gray-800">Premium Members</h2>
//         <select
//           value={sortOrder}
//           onChange={handleSortChange}
//           className="mt-4 md:mt-0 border border-gray-300 px-4 py-2 rounded-md"
//         >
//           <option value="asc">Sort by Age: Low to High</option>
//           <option value="desc">Sort by Age: High to Low</option>
//         </select>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {biodatas.slice(0, 6).map((biodata) => (
//           <div key={biodata._id} className="border rounded-lg shadow p-5 bg-white">
//             <img 
//               src={biodata.image || "/default-avatar.png"} 
//               alt="profile" 
//               className="w-full h-48 object-cover rounded-md mb-4" 
//             />
//             <h3 className="text-lg font-semibold">{biodata.biodataType} | ID: {biodata.biodataId}</h3>
//             <p className="text-sm text-gray-600">Division: {biodata.permanentDivision}</p>
//             <p className="text-sm text-gray-600">Age: {biodata.age}</p>
//             <p className="text-sm text-gray-600 mb-3">Occupation: {biodata.occupation}</p>
//             <Link to={`/biodata/${biodata._id}`}>
//               <button className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition">
//                 View Profile
//               </button>
//             </Link>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default PremiumBiodatas;
