// // import axios from 'axios';
// // import React from 'react';
// // import useAuth from './useAuth';

// // const axiosSecure=axios.create({
// //     baseURL:`http://localhost:5000`
// // })
// // const useAxiosSecure = () => {

// //     const {user}=useAuth()

// //    axiosSecure.interceptors.request.use(function (config) {
// //     // Do something before request is sent
// //   config.headers.Authorization=`Bearer ${user?.accessToken}`
// //     return config;
// //   }, function (error) {
// //     // Do something with request error
// //     return Promise.reject(error);
// //   });
   
// //     return axiosSecure
// // };

// // export default useAxiosSecure;

// import axios from 'axios';
// import useAuth from './useAuth';

// const axiosSecure = axios.create({
//   baseURL: `http://localhost:5000`,
// });

// const useAxiosSecure = () => {
//   const { user } = useAuth();

//   // Attach the interceptor ONCE for THIS instance
//   axiosSecure.interceptors.request.use(
//     (config) => {
//       if (user?.accessToken) {
//         config.headers.Authorization = `Bearer ${user.accessToken}`;
//       }
//       return config;
//     },
//     (error) => Promise.reject(error)
//   );

//   return axiosSecure;
// };

// export default useAxiosSecure;

import axios from 'axios';
import { useEffect } from 'react';
import useAuth from './useAuth';

const axiosSecure = axios.create({
  baseURL: `http://localhost:5000`,
});

const useAxiosSecure = () => {
  const { user } = useAuth();

  useEffect(() => {
    const interceptor = axiosSecure.interceptors.request.use(
      (config) => {
        if (user?.accessToken) {
          config.headers.Authorization = `Bearer ${user.accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    return () => {
      // Eject the interceptor when component unmounts
      axiosSecure.interceptors.request.eject(interceptor);
    };
  }, [user]);

  return axiosSecure;
};

export default useAxiosSecure;

