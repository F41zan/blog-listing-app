import React from "react";

const ErrorUi = ({ type }) => {
  return (
    <div className="min-h-screen flex flex-col  sm:ml-20 sm:mt-20 items-center justify-center sm:items-start sm:justify-start  px-4">
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold">
        {type === "not-found" ? "404" : "Error"}
      </h1>

      <h4 className="mt-4 text-base sm:text-lg md:text-2xl text-gray-500">
        {type === "not-found"
          ? "The requested page was not found."
          : "Something went wrong while fetching data."}
      </h4>
    </div>
  );
};

export default ErrorUi;