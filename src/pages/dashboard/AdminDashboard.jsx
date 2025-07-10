import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const AdminDashboard = () => {
  const axiosSecure = useAxiosSecure();
  const [counts, setCounts] = useState({
    totalBiodata: 0,
    maleBiodata: 0,
    femaleBiodata: 0,
    premiumBiodata: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Get all biodatas
        const biodataRes = await axiosSecure.get("/biodatas");
        const biodatas = biodataRes.data;

        const totalBiodata = biodatas.length;
        const maleBiodata = biodatas.filter(b => b.biodataType === "Male").length;
        const femaleBiodata = biodatas.filter(b => b.biodataType === "Female").length;
        const premiumBiodata = biodatas.filter(b => b.premiumRole === "yes").length;

        // Get all contact requests
        const contactReqRes = await axiosSecure.get("/contactrequests");
        const totalRevenue = (contactReqRes.data.length) * 5;

        setCounts({
          totalBiodata,
          maleBiodata,
          femaleBiodata,
          premiumBiodata,
          totalRevenue,
        });
      } catch (error) {
        console.error("Failed to load admin dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, [axiosSecure]);

  return (
    <div className="p-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-red-600">
        Admin Dashboard Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow-md p-6 rounded">
          <h3 className="text-lg font-semibold mb-2">Total Biodata</h3>
          <p className="text-3xl font-bold text-red-600">{counts.totalBiodata}</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded">
          <h3 className="text-lg font-semibold mb-2">Male Biodata</h3>
          <p className="text-3xl font-bold text-blue-600">{counts.maleBiodata}</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded">
          <h3 className="text-lg font-semibold mb-2">Female Biodata</h3>
          <p className="text-3xl font-bold text-pink-600">{counts.femaleBiodata}</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded">
          <h3 className="text-lg font-semibold mb-2">Premium Biodata</h3>
          <p className="text-3xl font-bold text-green-600">{counts.premiumBiodata}</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded">
          <h3 className="text-lg font-semibold mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold text-purple-600">${counts.totalRevenue}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
