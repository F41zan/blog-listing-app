import React from "react";
import { Route, Routes } from "react-router";
import Blog from "../Pages/Blog";
import BlogDetails from "../Pages/BlogDetails";
import ScrollToTop from "../Utils/ScrollToTop";

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="blogs" element={<Blog />} />
        <Route path="blogs/:slug" element={<BlogDetails />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
