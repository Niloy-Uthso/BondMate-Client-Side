import React, { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { ClipLoader } from "react-spinners";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";

const NormalUserRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [checking, setChecking] = useState(true);
  const [isNormalUser, setIsNormalUser] = useState(false);

  useEffect(() => {
    const verifyNormalUser = async () => {
      if (user?.email) {
        try {
          const res = await axiosSecure.get(`/user-role?email=${user.email}`);
          if (res.data.role !== "admin") {
            // role is NOT admin → normal user allowed
            setIsNormalUser(true);
          }
        } catch (err) {
          console.error(err);
        }
      }
      setChecking(false);
    };

    verifyNormalUser();
  }, [user?.email, axiosSecure]);

  if (loading || checking) {
    return (
      <div className="h-screen flex justify-center items-center bg-black">
        <ClipLoader color="#ba1676" size={50} />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isNormalUser) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default NormalUserRoute;
