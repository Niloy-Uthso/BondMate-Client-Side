import {
  createBrowserRouter,
 } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/home/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Authintication/Login";
import Register from "../pages/Authintication/Register";
import EditBiodata from "../pages/dashboard/EditBiodata";
import PrivateRoutes from "../routes/PrivateRoutes";
import DashboardLayout from "../components/DashboardLayout";



 export const router = createBrowserRouter([
  {
    path: "/",
     Component:RootLayout,
     children:[

      {
        index:true,
        Component:Home
      },
      {
  path: "/dashboard",
  element: (
    <PrivateRoutes>
       <DashboardLayout></DashboardLayout>
    </PrivateRoutes>
  ),
  children: [
//     {
//   path: "create",
//   element: <CreateBiodata /> // same form, just no prefilled data
// },
{
  path: "edit",
  element: <EditBiodata></EditBiodata> // fetch biodata and allow editing
}
    // { path: "view", element: <ViewBiodata /> },
    // { path: "contact-requests", element: <MyContactRequests /> },
    // { path: "favourites", element: <Favourites /> }
  ]
}

     ]
  },

  {

    path:"/",
    Component:AuthLayout,
    children:[
      {
        path:"login",
        Component:Login
      },
      {
        path:"register",
        Component:Register
      }
    ]

  }
]);