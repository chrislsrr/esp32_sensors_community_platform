import { createBrowserRouter } from "react-router-dom";
import HomeScreen from "../pages/home/HomeScreen";
import DefaultScreen from "../pages/default/DefaultScreen";
import MenuWrapper from "../Menus/MenuWrapper";
import Protected from "./Protected";
import MyDevicesScreen from "../pages/MyDevicesScreen/MyDevicesScreen";
import LoginScreen from "../pages/login/LoginScreen";
import LandingScreen from "../pages/landing/LandingScreen";
import RegisterScreen from "../pages/register/RegisterScreen";
import ForgotPasswordScreen from "../pages/forgotPassword/ForgotPasswordScreen";

const DefaultRouter = createBrowserRouter([
  { path: "/", element: <LandingScreen /> },
  { path: "/dashboard", 
    element: <MenuWrapper />, 
    children: [
      { path: "/dashboard", element: <HomeScreen /> },
      { path: "/dashboard/my_devices", element: <Protected><MyDevicesScreen /></Protected> }
    ]
  },

  { path: "/login", element: <LoginScreen /> },
  { path: "/register", element: <RegisterScreen />},
  { path: "/forgot", element: <ForgotPasswordScreen /> }

]);

export default DefaultRouter;