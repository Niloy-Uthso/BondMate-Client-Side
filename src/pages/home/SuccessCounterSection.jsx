import React, { useEffect, useState } from "react";
import CountUp from "react-countup";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const SuccessCounterSection = () => {
  const [stats, setStats] = useState({
    totalBiodata: 0,
    maleBiodata: 0,
    femaleBiodata: 0,
    totalMarriages: 0,
  });

  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    axiosSecure.get("/admin-dashboard-stats").then((res) => {
      setStats({
        totalBiodata: res.data.totalBiodata,
        maleBiodata: res.data.maleBiodata,
        femaleBiodata: res.data.femaleBiodata,
        totalMarriages: res.data.totalRevenue, // If you use another field for marriages, replace here.
      });
    });
  }, [axiosSecure]);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-center mb-8 text-red-600">Our Success in Numbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-4xl font-bold text-blue-600">
              <CountUp end={stats.totalBiodata} duration={3} />
            </h3>
            <p className="mt-2 text-gray-600">Total Biodatas</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-4xl font-bold text-pink-600">
              <CountUp end={stats.femaleBiodata} duration={3} />
            </h3>
            <p className="mt-2 text-gray-600">Female Biodatas</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-4xl font-bold text-blue-800">
              <CountUp end={stats.maleBiodata} duration={3} />
            </h3>
            <p className="mt-2 text-gray-600">Male Biodatas</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 md:col-span-3">
            <h3 className="text-4xl font-bold text-green-600">
              <CountUp end={stats.totalMarriages} duration={3} />
            </h3>
            <p className="mt-2 text-gray-600">Marriages Completed</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessCounterSection;
