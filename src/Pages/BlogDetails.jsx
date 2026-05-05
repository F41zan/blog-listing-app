import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import generateSlug from "../Utils/generateSlug";
import axios from "axios";
import { postEndPoint } from "../Api/Urls";
import Card from "../Components/Card";
import BlogDetailSkeleton from "../Components/BlogDetailSkeleton";
import ErrorUi from "../Components/ErrorUi";

const BlogDetails = () => {
  const [allPost, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const { slug } = useParams();
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null); 
      let timer;
      try {
        const res = await axios.get(postEndPoint);
        setAllPosts(res.data);
      } catch (err) {
        setError(err);
      } finally {
        timer = setTimeout(() => {
          setLoading(false);
        }, 200);
      }
    };

    fetchPosts();

    return () => clearTimeout(timer);
  }, [slug]);

  const blog = allPost.find((post) => generateSlug(post.title) === slug);
  if (loading) return <BlogDetailSkeleton />;
  if (error) {
    return <ErrorUi type="error" />;
  }

  if (!blog) {
    return <ErrorUi type="not-found" />;
  }

  const relatedBlog = allPost.filter((post) => post.id !== blog.id).slice(0, 3);
  return (
    <div className="h-fit pb-10">
      <div className="head bg-black text-white px-[clamp(20px,3vw,40px)] pt-1 lg:px-[10%] min-[400px]:pb-10">
        <div className="mt-20 pb-14">
          <h2 className="text-[clamp(30px,3.5vw,40px)] md:text-[clamp(40px,6vw,60px)] font-bold font-outfit">
            {blog.title.charAt(0).toUpperCase() + blog.title.slice(1)}
          </h2>
        </div>
      </div>

      <div className="p-[20px]">
        <div className="lg:px-[10%] ">
          <div className="max-[400]:h-50 w-full object-cover overflow-hidden min-[400px]:mt-[-65px] z-20 min-[400px]:px-[5%]">
            <img
              src={`https://picsum.photos/seed/${blog.id}/600/400`}
              // i used here seed bcoz i want to show every time a same img on a particular post
              alt="blog"
              className="w-full h-full object-cover group-hover:scale-[1.1] duration-300"
            />
          </div>
          <div className="pt-10 px-[5%] text-xl md:text-2xl">
            {blog.body.charAt(0).toUpperCase() + blog.body.slice(1)}
          </div>
        </div>

        <div className="mt-20">
          <h4 className="text-center font-outfit  text-[15px] sm:text-[20px] md:text-2xl font-semibold">
            Related Post
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:px-[10%] px-[5%] mt-6 lg:mt-8 gap-8 lg:gap-10">
            {relatedBlog.map((blog) => (
              <Card post={blog} key={blog.id} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
