import React from 'react';
import useAuth from '../hooks/useAuth';
import { Navigate } from 'react-router';
import { ClipLoader } from 'react-spinners';

const PrivateRoutes = ({children}) => {
    const {user,loading}= useAuth()

   if (loading) {
  return (
    <div className="h-screen flex justify-center items-center bg-black">
      <ClipLoader color="#ba1676" size={50} />
    </div>
  );
}

    if(!user){
       return  <Navigate to={"/login"}>   </Navigate>
    }

    return children
};

export default PrivateRoutes;