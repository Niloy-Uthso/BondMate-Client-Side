// // src/hooks/useBiodataStatus.jsx
// import { useQuery } from '@tanstack/react-query';
// import useAuth from './useAuth';
// import useAxiosSecure from './useAxiosSecure';

// const useBiodataStatus = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();

//   const { data, isLoading } = useQuery({
//     queryKey: ['biodata-status', user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/biodata/${user.email}`);
//       return res.data;
//     },
//   });

//   return { biodataExists: !!data, biodata: data, isLoading };
// };

// export default useBiodataStatus;
