import React from "react";
import { Heading } from "../Shared/Heading";
import Image1 from "../../assets/blog/blog-1.jpg";
import Image2 from "../../assets/blog/blog-2.jpg";
import Image3 from "../../assets/blog/blog-3.jpg";

const Blog = () => {
  const blogData = [
    {
      title: "How to choose perfect smartwatch?",
      subtitle:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      published: "20 Jan, 2024 by Dilshad",
      img: Image1,
    },
    {
      title: "How to choose perfect gadget?",
      subtitle:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      published: "20 Jan, 2024 by Dilshad",
      img: Image2,
    },
    {
      title: "How to choose VR headset?",
      subtitle:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      published: "20 Jan, 2024 by Dilshad",
      img: Image3,
    },
  ];
  return (
    <div>
      <div className="">
        <Heading title="Recent News" subtitle="Explore Our Blogs" />
        {/* Blog Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 gap-y-8 md:gap-y-7 sm:gap-y-4">
          {/* Blog */}
          {blogData.map((data) => (
            <div className="">
              <div className="overflow-hidden rounded-2xl">
                {/* Image section */}
                <img
                  src={data.img}
                  className="w-full h-[220px] object-fill rounded-2xl hover:scale-105 duration-500"
                />
              </div>
              {/* Content Section */}
              <div className="space-y-2 mt-2">
                <p className="text-xs text-gray-500"> {data.published} </p>
                <p className="font-bold line-clamp-1"> {data.title} </p>
                <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                  {" "}
                  {data.subtitle}{" "}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
