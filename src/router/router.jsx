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
import CreateBiodata from "../pages/dashboard/CreateBiodata";
import ViewBiodata from "../pages/dashboard/ViewBiodata";
import BiodatasPage from "../pages/home/BiodatasPage";
import BiodataDetails from "../pages/BiodataDetails";
import MyFavourites from "../pages/dashboard/MyFavourites";
import Checkout from "../pages/Checkout";
import Payment from "../components/Payment";
import MyContactRequest from "../pages/dashboard/MyContactRequest";
import AdminDashboard from "../pages/dashboard/AdminDashboard";
import ManageUsers from "../pages/dashboard/ManageUsers";
import ApprovedPremium from "../pages/dashboard/ApprovedPremium";
import ApprovedContactRequest from "../pages/dashboard/ApprovedContactRequest";



export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [

      {
        index: true,
        Component: Home
      },

      {
        path: "/biodatas",
        Component: BiodatasPage
      },

      {
        path: "/biodata-details/:id",
        element: <PrivateRoutes> <BiodataDetails></BiodataDetails></PrivateRoutes>,
      },

      {
        path: "/checkout/:biodataId",
        element: (

          <PrivateRoutes>
            <Payment></Payment>
          </PrivateRoutes>

        )
      },
      {
        path: "/dashboard",
        element: (
          <PrivateRoutes>
            <DashboardLayout></DashboardLayout>
          </PrivateRoutes>
        ),
        children: [
          {
            path: "create",
            element: <CreateBiodata></CreateBiodata> // 
          },
          {
            path: "edit",
            element: <EditBiodata></EditBiodata>
          },
          {
            path: "view",
            element: <ViewBiodata></ViewBiodata>
          },
          {
            path: "contact-requests",
            element: <MyContactRequest></MyContactRequest>
          },
          {
            path: "favourites",
            element: <MyFavourites></MyFavourites>
          },
          {

            path: "admin",
            element: <AdminDashboard></AdminDashboard>
          
          },
          {
            path:"manage",
            element: <ManageUsers></ManageUsers>
          },
          {
            path:"approvedPremium",
            element:<ApprovedPremium></ApprovedPremium>
          },
          {
            path:"approvedContactRequest",
            element: <ApprovedContactRequest></ApprovedContactRequest>
          }
        ]
      },



    ]
  },

  {

    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login
      },
      {
        path: "register",
        Component: Register
      }
    ]

  }
]);