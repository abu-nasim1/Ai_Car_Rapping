import AuthLayout from "@/authLayout/AuthLayout";
import Login from "@/pages/auth/Login";
import SignUp from "@/pages/auth/SignUp";
import ChooseYourPlan from "@/pages/ChooseYourPlan";
import HowItWorks from "@/pages/how-it-works/HowItWorks";
import Onboarding from "@/pages/Onboarding";
import Payment from "@/pages/Payment";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/mainLayout/MainLayout";
import About from "../pages/about/About";
import Forshops from "../pages/ForShop/Forshops";
import Home from "../pages/home/Home";

import PartnerDashboardLayout from "@/pages/partnerdashboard/PartnerDashboardLayout";
import Reports from "@/pages/partnerdashboard/Reports";
import WidgetSetting from "@/pages/partnerdashboard/WidgetSetting";
import Pricing from "@/pages/pricing/Pricing";
import Settings from "@/pages/Settings";
import Notification from "@/pages/Notification";
import Contact from "@/pages/contact/Contact";
import Blog from "@/pages/blog/Blog";
import BlogDetails from "@/pages/blog/blog-details/BlogDetails";
import Leads from "@/components/Leads";

const router = createBrowserRouter([
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Login />,
      },
      {
        path: "signup",
        element: <SignUp />,
      },
    ],
  },
  {
    path: "/onboarding",
    element: <Onboarding />,
  },
  {
    path: "/choose-plan",
    element: <ChooseYourPlan />,
  },
  {
    path: "/payment",
    element: <Payment />,
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/for-shops", element: <Forshops /> },
      { path: "/how-it-works", element: <HowItWorks /> },
      { path: "/contact", element: <Contact /> },
      { path: "/blog", element: <Blog /> },
      { path: "/blog-details/:id", element: <BlogDetails /> },
      { path: "/pricing", element: <Pricing /> },
    ],
  },
  {
    path: "/partner-dashboard",
    element: <PartnerDashboardLayout />,
    children: [
      {
        index: true,
        element: <Leads />,
      },
      {
        path: "widget-setting",
        element: <WidgetSetting />,
      },
      {
        path: "report",
        element: <Reports />,
      },
    ],
  },
  {
    path: "/setting",
    element: <Settings />,
  },
  {
    path: "/notification",
    element: <Notification />,
  },
  {
    path: "*",
    element: <h1>Not Found</h1>,
  },
]);

export default router;
