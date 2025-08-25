import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainApp from "./mainApp";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainApp />,
  },

]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
