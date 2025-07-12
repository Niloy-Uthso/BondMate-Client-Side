import React from 'react';
import { Toaster } from 'react-hot-toast';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div>
            <Toaster position="top-right" reverseOrder={false} />
            <Outlet></Outlet>
        </div>
    );
};

export default AuthLayout;