// Central route table. Public pages sit outside; everything else is behind ProtectedRoute + DashboardLayout.
// Pages are lazy-loaded so each one is its own bundle.
import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout.jsx";
import ProtectedRoute from "../components/guards/ProtectedRoute.jsx";
import PermissionRoute from "../components/guards/PermissionRoute.jsx";
import PageSkeleton from "../components/feedback/PageSkeleton.jsx";

import Login from "../pages/auth/Login.jsx";

const Home = lazy(() => import("../pages/home/Home.jsx"));
const Thing = lazy(() => import("../pages/thing/Thing.jsx"));

const page = (element) => <Suspense fallback={<PageSkeleton />}>{element}</Suspense>;

const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: "/", element: page(<Home />) },
          {
            // Add one block like this per feature page.
            element: <PermissionRoute permission="thing.read" />,
            children: [{ path: "/things", element: page(<Thing />) }],
          },
        ],
      },
    ],
  },
  { path: "*", element: <div className="p-8">Page not found</div> },
]);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}
