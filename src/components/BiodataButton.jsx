import { useEffect, useState } from "react";
import { Link } from "react-router"; // ✅ fixed this import
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";

const BiodataButton = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [biodataExists, setBiodataExists] = useState(false);

  useEffect(() => {
    const fetchBiodata = async () => {
      try {
        const res = await axiosSecure.get(`/biodata/${user.email}`, {
          headers: {
            authorization: `Bearer ${localStorage.getItem("access-token")}`,
          },
        });
        if (res.data) {
          setBiodataExists(true);
        }
      } catch (error) {
        setBiodataExists(false);
      }
    };

    if (user?.email) fetchBiodata();
  }, [user, axiosSecure]);

  return (
    <Link
      to={biodataExists ? "/dashboard/edit" : "/dashboard/create"}
      className="block hover:bg-red-700 px-3 py-2 rounded"
    >
      {biodataExists ? "Edit Biodata" : "Create Biodata"}
    </Link>
  );
};

export default BiodataButton;
