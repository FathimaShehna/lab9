import { RouterProvider } from "react-router-dom";
import router from "./components/router";
import React from "react";
function App() {
  return <RouterProvider router={router} />;
}
export default App;