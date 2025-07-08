import { useEffect, useState } from "react";
// import useAuth from "../../hooks/useAuth";
import axios from "axios";
import { Link } from "react-router";
import useAuth from "../hooks/useAuth";

const BiodataButton = () => {
  const { user } = useAuth();
  const [biodataExists, setBiodataExists] = useState(false);
  const [biodataId, setBiodataId] = useState(null);

  useEffect(() => {
    const fetchBiodata = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/biodata/${user.email}`);
        if (res.data) {
          setBiodataExists(true);
          setBiodataId(res.data._id); // or whatever id your biodata uses
        }
      } catch (error) {
        setBiodataExists(false);
      }
    };

    if (user?.email) fetchBiodata();
  }, [user]);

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
