// src/routes/NormalUserRoute.jsx
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { ClipLoader } from "react-spinners";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";

const NormalUserRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [isNormalUser, setIsNormalUser] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkUserRole = async () => {
      if (user?.email) {
        try {
          const res = await axiosSecure.get(`/user-role?email=${user.email}`);
          // Allow if NOT admin
          setIsNormalUser(res.data.role !== "admin");
        } catch (err) {
          console.error(err);
        } finally {
          setChecking(false);
        }
      } else {
        setChecking(false);
      }
    };

    checkUserRole();
  }, [user?.email, axiosSecure]);

  if (loading || checking) {
    return (
      <div className="h-screen flex justify-center items-center bg-black">
        <ClipLoader color="#ba1676" size={50} />
      </div>
    );
  }

  if (!user || !isNormalUser) {
    // If no user or if admin, send to login or dashboard
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default NormalUserRoute;
