import React from "react";
import CardSkeleton from "./CardSkeleton";

const BlogDetailSkeleton = () => {
  return (
    <div className="animate-pulse pb-10">
      <div className="bg-gray-300 px-[clamp(20px,3vw,40px)] pt-1 lg:px-[10%] pb-10">
        <div className="mt-20 pb-14">
          <div className="h-10 md:h-14 bg-gray-400 rounded w-3/4"></div>
          <div className="h-10 md:h-14 bg-gray-400 rounded w-1/2 mt-4"></div>
        </div>
      </div>

      <div className="p-[30px] ">
        <div className="lg:px-[10%] ">
          <div className=" max-[400px]:h-50 h-60 max-[400px]:mt-0 md:px-[5%]  md:h-[450px] w-full bg-gray-300 rounded-lg mt-[-40px]"></div>

          <div className="pt-10 px-[10%] space-y-4">
            <div className="h-6 bg-gray-300 rounded w-full"></div>
            <div className="h-6 bg-gray-300 rounded w-5/6"></div>
            <div className="h-6 bg-gray-300 rounded w-4/6"></div>
            <div className="h-6 bg-gray-300 rounded w-full"></div>
          </div>
        </div>

        <div className="mt-20">
          <div className="h-8 bg-gray-300 rounded w-40 mx-auto mb-8"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:px-[10%] px-[5%] gap-8">
            {Array.from({ length: 3 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailSkeleton;