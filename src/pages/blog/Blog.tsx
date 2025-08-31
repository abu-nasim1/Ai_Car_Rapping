import Container from "@/components/reusable/container/Container";
import { ChevronRight, CircleUser } from "lucide-react";
import { useState } from "react";
import { articles, featuredPost, sidePosts } from "./blog.data";
import { Link } from "react-router-dom";
import ReusableText from "@/utils/ReusableText";


export default function Blog() {
  const [tabOpen, setTabOpen] = useState("View All");
  const tabData = articles.filter((el) => {
    if (tabOpen === "View All") {
      return el;
    } else return el.id % 2 === 0;
  });
  return (
    <Container>
      
        {/* Main Content */}
        <div className="space-y-16  lg:space-y-[150px]">
          <ReusableText title="   Growth Tips For Automotive Wrap Shops" desc="   We built wrapmyride.ai to help wrap businesses grow — and this
              blog is your free resource to do just that. From lead generation
              strategies to case studies and visualizer hacks, we cover what
              works so you can wrap more vehicles and close more installs." />

          {/* Featured Posts */}
          <section className="">
            <h2 className="text-2xl font-semibold mb-8">Featured blog posts</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Featured post */}
              <div className=" ">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full rounded-xl max-h-[400px] object-cover"
                />
                <div className="mt-6">
                  <div className="flex items-center text-xs text-[#000] font-semibold  mb-3 gap-2">
                    <span className="py-1 rounded-md px-2 bg-[#EEE] ">
                      {featuredPost.category}
                    </span>

                    <span>{featuredPost.readTime}</span>
                  </div>
                  <h3 className="text-3xl font-semibold mb-2">
                    {featuredPost.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-5">
                    {featuredPost.description}
                  </p>
                  <Link
                    to={'/blog-details/1'}
                    className="text-blue-600 text-sm hover:underline"
                  >
                    Read more{" "}
                    <ChevronRight
                      className="inline-block text-black"
                      size={18}
                    />
                  </Link>
                </div>
              </div>

              {/* Side posts */}
              <div className="flex flex-col gap-6">
                {sidePosts.map((post) => (
                  <div
                    key={post.title}
                    className="flex gap-3 items-center   rounded-lg overflow-hidden"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-[150px] h-[150px] md:w-[200px] md:h-[170px] rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="p-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center font-semibold text-xs text-[#000] mb-1 gap-2">
                          <span className="py-1 px-2 rounded-md bg-[#EEE]">
                            {post.category}
                          </span>

                          <span>{post.readTime}</span>
                        </div>
                        <h4 className="text-base md:text-left xl:text-xl my-3 font-semibold ">
                          {post.title}
                        </h4>
                      </div>
                      <Link
                    to={'/blog-details/1'}
                    className="text-blue-600 text-sm hover:underline"
                  >
                    Read more{" "}
                    <ChevronRight
                      className="inline-block text-black"
                      size={18}
                    />
                  </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

            {/* Categories */}
          <section className="">
            <div className="flex flex-wrap gap-1 mb-16">
              {[
                "View All",
                "Category One",
                "Category Two",
                "Category Three",
                "Category Four",
              ].map((cat, index) => (
                <button
                  onClick={() => {
                    setTabOpen(cat);
                  }}
                  key={index}
                  className={`text-sm py-1 px-2 font-medium md:py-2 md:px-4 rounded-full hover:bg-black hover:text-white cursor-pointer  text-black transition-all duration-500 ${
                    tabOpen === cat && "bg-black text-white "
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {tabData.map((article) => (
              <Link to={`/blog-details/${article.id}`}>
                <div key={article.id} className="">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full min-h-[260px] rounded-2xl  object-cover"
                  />
                  <div className="mt-4 md:mt-7">
                    <span className="inline-block text-xs px-2 bg-[#EEE] rounded-md py-2 mb-3">
                      {article.category}
                    </span>
                    <h3 className="text-2xl font-semibold mb-2 hover:text-blue-600 transition">
                      {article.title}
                    </h3>
                    <p className=" text-[#2C2C2C] mb-2">
                      {article.description}
                    </p>
                    <div className="flex items-center text-xs  gap-4">
                      <CircleUser className="h-10 w-10" />
                      <div className=" text-sm">
                        <h1 className="font-medium">Full Name</h1>
                        <div className="flex gap-1 items-center text-sm">
                          <span>{article.date}</span>
                          <span>•</span>
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
              ))}
            </div>
          </section>

          {/* Newsletter Signup */}
          <div className="bg-[#F5F5F5] flex flex-col lg:flex-row justify-between items-center rounded-lg py-12 lg:py-[112px] px-5 lg:px-16">
            <div>
              <h3 className="font-semibold text-3xl md:text-4xl mb-6">
              Sign up for our newsletter
            </h3>
            <p className="text-gray-600 mb-6">
              Get the latest tips, trends, and insights delivered straight to
              your inbox.
            </p>
            </div>
            <div className="  lg:w-lg ">
             <div className="bg-white w-full flex gap-2 p-2 rounded-full">
               <input
                placeholder="Type your email"
                   className=" border border-[#0000001F] px-3 w-full rounded-full bg-[#F5F5F5] py-2 "
              />
              <button className="bg-gradient-to-r from-[#FF0055] to-[#F94CFF] whitespace-nowrap hover:bg-pink-600 rounded-full text-white px-6">
                Join Now
              </button>
             </div>
             <p className="text-xs pl-2 text-[#2C2C2C] mt-4">By clicking Sign Up you're confirming that you agree with our <span className="underline">Terms and Conditions.</span></p>
            </div>
          </div>
        </div>
     
    </Container>
  );
}
