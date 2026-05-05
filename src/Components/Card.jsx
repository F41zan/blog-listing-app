import React, { useState } from "react";
import generateSlug from "../Utils/generateSlug";
import { Link, NavLink } from "react-router";

const Card = ({ post }) => {
  const { title, id } = post;

  return (
    <NavLink to={`/blogs/${generateSlug(title)}`}>
      <div className="border border-[1px] border-[#d9d9d9] group">
        <div className="h-40 lg:h-60 w-full object-cover overflow-hidden ">
          <img
            src={`https://picsum.photos/seed/${post.id}/600/400`}
            // i used here seed bcoz i want to show every time a same img on a particular post
            alt="blog"
            className="w-full h-full object-cover group-hover:scale-[1.1] duration-300"
          />
        </div>
        <div className="p-[25px] md:flex md:flex-col  md:h-[250px] md:justify-between">
          <div>
            <h2 className="head text-[16px] md:text-[18px] lg:text-[20px] font-outfit font-light">
              {title?.charAt(0).toUpperCase() + title.slice(1)}
            </h2>
          </div>
          <div className="lower-div mt-12 md:mt-0 ">
            <div className="h-[0.5px] !w-full bg-[#d9d9d9]"></div>
            <div className="flex justify-between items-center mt-5">
              <div className="date lg:text-[17px]">2026-03-05</div>
              <div className="flex gap-[4px] items-center">
                <div className="logo-icon font-extralight text-[#535353] text-[22px]">
                  <i className="ri-time-line "></i>
                </div>
                <p>5 mins</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NavLink>
  );
};

export default Card;
