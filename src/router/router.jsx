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
import AdminRoute from "../routes/AdminRoute";
import NormalUserRoute from "../routes/NormalUserRoute";
import GotMarried from "../pages/dashboard/GotMarried";
import AdminSuccessStories from "../pages/dashboard/AdminSuccessStories";
import AboutUs from "../pages/AboutUs";
import ContactUs from "../pages/ContactUs";
import HelpCenter from "../pages/HelpCenter";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import TermsAndConditions from "../pages/TermsAndConditions";
import Faq from "../pages/Faq";
import ErrorPage from "../pages/ErrorPage";



export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement:<ErrorPage></ErrorPage>,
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
          path: "/about",
          Component:AboutUs
      },
      {
        path: "/contact",
        Component: ContactUs
      },
      {
        path:"/support",
        Component:HelpCenter
      },
      {
        path:"/privacy",
        Component:PrivacyPolicy
      },
      {
        path:"/terms",
        Component:TermsAndConditions
      },
      {
        path:"faq",
        Component:Faq
      },
      

      {
        path: "/checkout/:biodataId",
        element: 

          <PrivateRoutes>
            <Payment></Payment>
          </PrivateRoutes>

        
      },
      {
        path: "/dashboard",
        element: 
          <PrivateRoutes>
            <DashboardLayout></DashboardLayout>
          </PrivateRoutes>
        ,
        children: [
          {
            path: "create",
            element: <NormalUserRoute><CreateBiodata></CreateBiodata></NormalUserRoute>   
          },
          {
            path: "edit",
            element: <NormalUserRoute><EditBiodata></EditBiodata></NormalUserRoute>
          },
          {
           path: "success",
           element :<NormalUserRoute><GotMarried></GotMarried></NormalUserRoute>

          },
          {
            path: "view",
            element: <NormalUserRoute><ViewBiodata></ViewBiodata></NormalUserRoute>
          },
          {
            path: "contact-requests",
            element: <NormalUserRoute><MyContactRequest></MyContactRequest></NormalUserRoute>
          },
          {
            path: "favourites",
            element: <NormalUserRoute><MyFavourites></MyFavourites></NormalUserRoute>
          },
          {

            path: "admin",
            element: <AdminRoute><AdminDashboard></AdminDashboard></AdminRoute>
          
          },
          {
            path:"manage",
            element:  <AdminRoute><ManageUsers></ManageUsers></AdminRoute>
          },
          {
            path:"approvedPremium",
            element:<AdminRoute><ApprovedPremium></ApprovedPremium> </AdminRoute>
          },
          {
            path:"approvedContactRequest",
            element: <AdminRoute><ApprovedContactRequest></ApprovedContactRequest></AdminRoute>
          },
          {
            path: "adminsuccess",
            element: <AdminRoute> <AdminSuccessStories></AdminSuccessStories> </AdminRoute>
          }
        ]
      },



    ]
  },

  {

    path: "/",
    Component: AuthLayout,
    errorElement:<ErrorPage></ErrorPage>,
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