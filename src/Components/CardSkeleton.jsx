import React from "react";

const CardSkeleton = () => {
  return (
    <div className="border border-[1px] border-[#d9d9d9] animate-pulse">
      <div className="h-40 lg:h-60 w-full bg-gray-300"></div>

      <div className="p-[25px] md:flex md:flex-col md:h-[250px] md:justify-between">
        <div>
          <div className="h-6 lg:h-8 bg-gray-300 rounded w-3/4"></div>
          <div className="h-6 bg-gray-300 rounded w-1/2 mt-3"></div>
        </div>

        <div className="lower-div mt-12 md:mt-0">
          <div className="h-[0.5px] w-full bg-gray-300"></div>

          <div className="flex justify-between items-center mt-5">
            <div className="h-4 bg-gray-300 rounded w-20"></div>

            <div className="flex gap-[4px] items-center">
              <div className="h-5 w-5 rounded-full bg-gray-300"></div>
              <div className="h-4 bg-gray-300 rounded w-14"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardSkeleton;
