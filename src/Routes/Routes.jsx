import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Products from "../Pages/Products";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Layout,
    children:[
        {
            index:true,
            Component:Home
        },
        {
            path:"/about",
            Component:About

        },
        {
            path:"/products",
            Component:Products
        }
    ]
  },
]);