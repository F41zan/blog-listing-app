import React, { useEffect, useState } from "react";
import Card from "../Components/Card";
import usePosts from "../Hooks/usePosts";
import InfiniteScroll from "react-infinite-scroll-component";
import CardSkeleton from "../Components/CardSkeleton";
import ErrorUi from "../Components/ErrorUi";

const Blog = () => {
  const { posts, fetchMore, hasMore, loading, loadingMore, error } = usePosts();
  if (error) return <ErrorUi type="error" />;
  return (
    <div className="h-fit pb-14">
      <div className="head bg-black text-white px-[clamp(20px,3vw,40px)] pt-1 lg:px-[10%]">
        <div className="mt-20 pb-14">
          <h2 className="text-[clamp(60px,8vw,90px)] md:text-[clamp(40px,6vw,60px)] font-bold font-outfit">
            Blogs
          </h2>
          <p className="text-[clamp(20px,3vw,30px)] font-outfit md:text-[clamp(15px,3vw,20px)]">
            Discover the latest insights
          </p>
        </div>
      </div>

      <InfiniteScroll
        dataLength={posts.length}
        next={fetchMore}
        hasMore={hasMore}
        loader={null}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:px-[10%] px-[30px] mt-14 gap-8 lg:gap-10">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <CardSkeleton key={index} />
              ))
            : posts.map((post) => <Card key={post.id} post={post} />)}
          {/* skeleton loader on initial  */}
          {loadingMore &&
            Array.from({ length: 3 }).map((_, index) => (
              <CardSkeleton key={`loading-${index}`} />
            ))} 
          {/* skeleton loader on load more pagination */}
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default Blog;
