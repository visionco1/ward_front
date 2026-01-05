import { createBrowserRouter, RouterProvider } from "react-router-dom";

// AuthGuard to protect routes and layout
import { MainLayout } from "@layouts/layout";
import { AuthGuard, GuestGuard } from "./guards";

// import all pages
import ErrorPage from "@pages/error";
import HomePage from "@pages/home";
import PrivacyPolicyPage from "@pages/privacy-policy";
import TermsConditionsPage from "@pages/terms-conditions";
import ServiceProvidersPage from "@pages/service-providers";

// start auth routes
import { authRouter } from "@f/auth/router";

// start dashboard routes
import { dashboardRouter } from "@d/router";

// start the router
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      // start main routes
      { path: "/", element: <HomePage /> },
      { path: "/privacy-policy", element: <PrivacyPolicyPage /> },
      { path: "/terms-conditions", element: <TermsConditionsPage /> },
      { path: "/service-providers/:id", element: <ServiceProvidersPage /> },

      // start auth routes
      {
        element: <GuestGuard />,
        children: [
          {
            children: authRouter,
          },
        ],
      },

      // start dashboard routes
      {
        element: <AuthGuard />,
        children: [
          {
            path: "/dashboard",
            children: [
              {
                path: "",
                element: dashboardRouter[0].element,
              },
              ...dashboardRouter,
            ],
          },
        ],
      },
    ],
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
