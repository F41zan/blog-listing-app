import React from "react";
import { Navigate, Route, Routes } from "react-router";
import Blog from "../Pages/Blog";
import BlogDetails from "../Pages/BlogDetails";
import ScrollToTop from "../Utils/ScrollToTop";

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Navigate to="/blogs" />} />
        <Route path="blogs" element={<Blog />} />
        <Route path="blogs/:slug" element={<BlogDetails />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
