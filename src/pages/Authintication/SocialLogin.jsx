import React from 'react';
import useAuth from '../../hooks/useAuth';
import { useNavigate, useLocation } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import useAxiosSecure from "../../hooks/useAxiosSecure";

const SocialLogin = () => {
  const { signInWithGoogle } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithGoogle();
      const user = result.user;

      // ✅ Send only the email, just like normal register
      await axiosSecure.post("/users", {
        email: user.email,
      });

      navigate(from, { replace: true });
    } catch (err) {
      console.error(err.message);
      alert("Google login failed.");
    }
  };

  return (
    <div className="mt-6 text-center">
      <button
        onClick={handleGoogleSignIn}
        className="w-full flex items-center justify-center gap-2 border px-4 py-2 rounded hover:bg-gray-50 transition shadow-sm"
      >
        <FcGoogle className="text-xl" />
        Continue with Google
      </button>
    </div>
  );
};

export default SocialLogin;
