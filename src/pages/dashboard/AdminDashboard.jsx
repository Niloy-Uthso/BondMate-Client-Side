import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ClipLoader } from "react-spinners";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const AdminDashboard = () => {
  const axiosSecure = useAxiosSecure();

  const { data: counts = {}, isLoading: loadingStats } = useQuery({
    queryKey: ["adminStats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin-dashboard-stats");
      return res.data;
    },
  });

  const { data: revenue = 0, isLoading: loadingRevenue } = useQuery({
    queryKey: ["siteRevenue"],
    queryFn: async () => {
      const res = await axiosSecure.get("/revenue");
      return res.data.revenue;
    },
  });

   
  const [outerRadius, setOuterRadius] = useState(120);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) {
        setOuterRadius(80); 
      } else {
        setOuterRadius(120); 
      }
    };

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (loadingStats || loadingRevenue) {
    return (
      <div className="h-screen flex justify-center items-center bg-black">
        <ClipLoader color="#ba1676" size={50} />
      </div>
    );
  }

  const pieData = [
    { name: "Total Biodata", value: counts.totalBiodata },
    { name: "Male Biodata", value: counts.maleBiodata },
    { name: "Female Biodata", value: counts.femaleBiodata },
    { name: "Premium Biodata", value: counts.premiumBiodata },
  ];

  return (
    <div className="p-6 mt-12">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-red-600">
        Admin Dashboard Overview
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="space-y-4">
          <div className="bg-white shadow-md p-6 rounded">
            <h3 className="text-lg font-semibold mb-2">Total Biodata</h3>
            <p className="text-3xl font-bold text-red-600">
              {counts.totalBiodata}
            </p>
          </div>
          <div className="bg-white shadow-md p-6 rounded">
            <h3 className="text-lg font-semibold mb-2">Male Biodata</h3>
            <p className="text-3xl font-bold text-blue-600">
              {counts.maleBiodata}
            </p>
          </div>
          <div className="bg-white shadow-md p-6 rounded">
            <h3 className="text-lg font-semibold mb-2">Female Biodata</h3>
            <p className="text-3xl font-bold text-pink-600">
              {counts.femaleBiodata}
            </p>
          </div>
          <div className="bg-white shadow-md p-6 rounded">
            <h3 className="text-lg font-semibold mb-2">Premium Biodata</h3>
            <p className="text-3xl font-bold text-green-600">
              {counts.premiumBiodata}
            </p>
          </div>
          <div className="bg-white shadow-md p-6 rounded">
            <h3 className="text-lg font-semibold mb-2">Total Revenue</h3>
            <p className="text-3xl font-bold text-purple-600">${revenue}</p>
          </div>
        </div>

        
        <div className="bg-white shadow-md p-6 rounded flex items-center justify-center">
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={outerRadius} // responsive!
                fill="#8884d8"
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
