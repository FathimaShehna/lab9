import { createBrowserRouter } from "react-router-dom";
import Register from "./auth/register";
import Login from "./auth/Login";
import ProductList from "./auth/ProductList";


const router = createBrowserRouter([
   { path: "/", element: <Register /> },
  { path: "/register", element: <Register /> },
  { path: "/login", element: <Login /> },
  { path: "/productList", element: <ProductList /> }
    ]);

export default router;