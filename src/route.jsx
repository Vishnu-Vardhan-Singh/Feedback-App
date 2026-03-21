import { createBrowserRouter } from "react-router";
import App from "./App";
import RoadmapPage from "./Pages/RoadmapPage";
import DetailPage from "./Pages/DetailPage";
import HomePage from "./Pages/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/detail",
        element: <DetailPage />,
      },
      {
        path: "/roadmap",
        element: <RoadmapPage />,
      },
    ],
  },
]);
