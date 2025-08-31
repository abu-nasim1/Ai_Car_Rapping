import Container from "@/components/reusable/container/Container";
// import { useParams } from "react-router-dom";
import blogImage from "../../../assets/blog/category/blog-tab-1.jpg";
import heroImage from "../../../assets/blog/blog1.jpg";
import {
  ChevronRight,
  ChevronLeft,
  Facebook,
  Linkedin,
  Link,
  Twitter,
} from "lucide-react";
import { sidePosts } from "../blog.data";
import { MdArrowOutward } from "react-icons/md";

export default function BlogDetails() {
  // const { id } = useParams();
  const post = {
    id: "instagram-traffic-conversion",
    title: "How to Convert Your Instagram Traffic Into Boosted Installs",
    slug: "instagram-traffic-conversion",
    excerpt:
      "Learn proven strategies to transform your Instagram followers into loyal app users with our comprehensive guide to conversion optimization.",
    content: {
      introduction: [
        "Instagram has become one of the most powerful platforms for driving app downloads and user acquisition. With over 2 billion monthly active users, the platform offers incredible opportunities for businesses to convert their social media presence into tangible growth metrics.",
        "In this comprehensive guide, we'll explore proven strategies and tactics that will help you transform your Instagram followers into loyal app users. From optimizing your bio link to creating compelling call-to-actions, we'll cover everything you need to know to maximize your conversion rates.",
      ],
      sections: [
        {
          title: "Key Strategies We'll Cover",
          content: [],
          keyPoints: [
            "Optimizing your Instagram bio for maximum conversion",
            "Creating compelling Stories that drive action",
            "Leveraging Instagram Shopping and product tags",
            "Building an effective content funnel",
            "Tracking and analyzing your conversion metrics",
          ],
        },
        {
          title: "1. Optimize Your Instagram Bio",
          content: [
            "Your Instagram bio is prime real estate for driving app installs. With only 150 characters and one clickable link, every word counts. Here's how to make the most of this valuable space.",
            "Start with a clear value proposition that immediately communicates what your app does and why users should download it. Use action-oriented language and include relevant keywords that your target audience might search for.",
          ],
        },
        {
          title: "2. Create Compelling Stories",
          content: [
            "Instagram Stories offer a unique opportunity to showcase your app in action. With features like swipe-up links (for accounts with 10k+ followers) and story stickers, you can create interactive experiences that drive installs.",
          ],
        },
        {
          title: "3. Leverage User-Generated Content",
          content: [
            "User-generated content serves as powerful social proof. Encourage your existing users to share screenshots, reviews, or creative uses of your app. This authentic content can significantly influence potential users' decision to download your app.",
          ],
        },
      ],
      conclusion: [
        "Converting Instagram traffic into app installs requires a strategic approach that combines compelling content, clear calls-to-action, and continuous optimization. By implementing these proven strategies, you'll be able to create a seamless pathway from Instagram engagement to app installation.",
        "Remember, success doesn't happen overnight. Test different approaches, analyze your metrics, and continuously refine your strategy based on what works best for your specific audience and app category.",
      ],
    },
    heroImage:
      "https://images.pexels.com/photos/3784391/pexels-photo-3784391.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    publishedDate: "March 15, 2024",
    readTime: "5 min read",
    author: {
      id: "author-1",
      name: "Marketing Team",
      avatar: "/api/placeholder/32/32",
    },
    tags: [
      "Instagram",
      "App Marketing",
      "User Acquisition",
      "Social Media",
      "Conversion",
    ],
    category: "Marketing",
    featured: true,
    relatedPosts: [
      "social-media-analytics",
      "mobile-app-marketing",
      "viral-instagram-content",
      "digital-marketing-future",
      "ux-optimization",
      "growth-hacking-startups",
    ],
  };

  return (
    <Container>
      {/* Main Content */}
      <main className=" ">
        <header className="mb-6 lg:mb-10">
          <h1 className="flex hover:underline cursor-pointer items-center gap-2">
            {" "}
            <ChevronLeft size={24} />
            <span className="text-[#3F51B5]"> All Posts</span>
          </h1>
        </header>
        <article className=" space-y-12  lg:space-y-[50px]">
          <div className="">
            <div className="flex items-center text-xs text-[#000] font-semibold  mb-5 gap-2">
              <span className="py-1 rounded-md px-2 bg-[#EEE] ">
                {post.category}
              </span>

              <span>{post.readTime}</span>
            </div>
            <h1 className="text-3xl lg:text-[42px] font-semibold text-gray-900 mb-4 leading-tight">
              {post.title}
            </h1>
          </div>

          {/* Hero Image */}
          <div className="mb-8 relative">
            <img
              src={heroImage}
              alt={post.title}
              className="w-full max-h-[50vh]  object-cover rounded-lg"
            />
          </div>
          <div className="flex justify-between mb-12 lg:mb-24 items-center md:items-start">
            <div className="flex items-center gap-5 md:gap-12">
              <div>
                <h1>Written by</h1>
                <h1 className="font-medium">Full Name</h1>
              </div>
              <div>
                <h1>Published on</h1>
                <h1 className="font-medium">22 January 2021</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link />
              <Linkedin />
              <Twitter />
              <Facebook />
            </div>
          </div>

          {/* Content Grid */}
          {/* grid grid-cols-1  lg:grid-cols-4 */}
          <div className="flex xl:flex-row flex-col  gap-8">
            {/* Main Content */}
            <div className="flex-1">
              {/* Introduction Section */}
              <section className="mb-8">
                <h2 className="text-2xl md:text-3xl lg:text-[40px] font-semibold text-gray-900 mb-5">
                  Introduction
                </h2>

                <div className="mb-16 space-y-4">
                  {/* {post.content.introduction.map((paragraph, index) => (
                    <p key={index} className="text-gray-700  leading-relaxed">
                      {paragraph}
                    </p>
                  ))} */}
                  <p className="text-gray-700  leading-relaxed">
                    Your Instagram is clean. Your work is stunning. You get
                    plenty of likes and follows, but your DMs are either silent
                    or filled with "how much?" messages that go nowhere. Sound
                    familiar?
                  </p>
                  <p className="text-gray-700  leading-relaxed">
                    Likes don't pay the bills. Booked installs do.
                  </p>
                  <p className="text-gray-700  leading-relaxed">
                    Your Instagram account is one of your most powerful
                    marketing tools, but only if you have a clear strategy to
                    turn engagement into revenue. Here’s how to do it.
                  </p>
                </div>
                {/* Inline Image */}
                <div className="mb-6">
                  <img
                    src={blogImage}
                    alt="Mobile app marketing"
                    className="w-full max-h-[400px] object-cover rounded-lg"
                  />
                </div>

                <div className="   mb-6">
                  <p className="text-sm py-0  border-l-2 pl-3 border-gray-600 ">
                    Image caption goes here
                  </p>
                </div>
              </section>

              <section className=" space-y-10 text-[#2C2C2C]">
                {/* Step 1  */}
                <div>
                  <h2 className="text-xl font-medium mb-4">
                    Step 1: Your Bio is Your Digital Storefront
                  </h2>
                  <p className="mb-4">
                    Your bio link is the single most valuable piece of real
                    estate on your Instagram profile. A generic link to your
                    homepage is a missed opportunity. It needs to lead to a
                    place designed for one thing: conversion.
                  </p>
                  <p>
                    Instead of just your website URL, use a “Link in Bio” tool
                    (like Linktree) or, even better, a dedicated landing page.
                    This link should promise instant value.
                  </p>
                </div>

                {/* Step 2  */}
                <div>
                  <h2 className="text-xl font-medium mb-4">
                    Step 2: Create “Conversion Content”
                  </h2>
                  <p className="mb-4">
                    Your feed should do more than just show off finished wraps.
                    It needs to invite potential customers to imagine their own
                    car transformation.
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong>Before-and-After Reels:</strong> These are
                      marketing gold. Show the dramatic change from stock paint
                      to finished wrap. Keep it short, snappy, and set to
                      trending audio.
                    </li>
                    <li>
                      <strong>Process Videos:</strong> Show the care and
                      precision of your work. This builds trust and justifies
                      your pricing.
                    </li>
                    <li>
                      <strong>Customer Features:</strong> Post photos of happy
                      customers with their newly wrapped vehicles. Social proof
                      is incredibly persuasive.
                    </li>
                  </ul>
                  <blockquote className="italic text-lg border-l-2 border-gray-700 pl-4 my-10">
                    “Ipsum sit mattis nulla quam nulla. Gravida id gravida ac
                    enim mauris id. Non pellentesque congue eget consectetur
                    turpis. Sapien, dictum molestie sem tempor. Diam elit, orci,
                    tincidunt aenean tempus.”
                  </blockquote>
                </div>

                {/* Step 3 */}
                <div>
                  <h2 className="text-xl font-medium mb-4">
                    Step 3: The Call-to-Action is Everything
                  </h2>
                  <p className="mb-4">
                    Every post and story needs to tell your followers exactly
                    what to do next.
                  </p>
                  <p className="mb-2">
                    <strong>Weak CTA:</strong> “Check out our latest project!”
                    <br />
                    <strong>Strong CTA:</strong> “Want to see how this satin
                    black finish would look on your ride? Tap the link in our
                    bio to visualize it instantly!”
                  </p>
                  <p>
                    This isn’t just a command; it’s an invitation to an
                    experience. You are offering them immediate, personal value,
                    not just asking them to browse.
                  </p>
                </div>

                {/* Setp 4 */}
                <div>
                  <h2 className="text-xl font-medium mb-2">
                    Step 4: The Magic is in the Link
                  </h2>
                  <p className="mb-4">
                    This is where it all comes together. When a potential
                    customer taps that link, they shouldn’t land on a boring
                    contact form. They should land on your{" "}
                    <strong>wrapmyride.ai visualizer.</strong>
                  </p>
                  <p className="mb-4">
                    Why? Because as soon as they get something from them, while
                    you’re always giving them something first.
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      They get an instant, exciting preview on their own car.
                    </li>
                    <li>You get a warm lead, not a cold inquiry form.</li>
                  </ul>
                </div>
              </section>
              {/* Conclusion */}
              <section className="mb-8 mt-10">
                <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
                  Conclusion
                </h3>

                <p className="text-gray-700 mb-4 leading-relaxed">
                  You’ve turned a passive scroller into an active, qualified
                  lead who has already seen—and approved of—the final product.
                </p>
              </section>
            </div>
            <div className="bg-[#F5F5F5] max-w-[500px] mx-auto max-h-[300px] xl:sticky xl:top-16 flex flex-col   items-center rounded-lg py-12  px-5 ">
              <div>
                <h3 className="font-semibold text-2xl  mb-6">
                  Sign up for our newsletter
                </h3>
                <p className="text-gray-600 mb-6">
                  Get the latest tips, trends, and insights delivered straight
                  to your inbox.
                </p>
              </div>
              <div className="   ">
                <div className="bg-white w-full flex gap-2 p-2 rounded-full">
                  <input
                    placeholder="Type your email"
                    className=" border border-[#0000001F] px-3 w-full rounded-full bg-[#F5F5F5] py-2 "
                  />
                  <button className="bg-gradient-to-r from-[#FF0055] to-[#F94CFF] whitespace-nowrap hover:bg-pink-600 rounded-full text-white px-6">
                    Join Now
                  </button>
                </div>
                <p className="text-xs pl-2 text-[#2C2C2C] mt-4">
                  By clicking Sign Up you're confirming that you agree with our{" "}
                  <span className="underline">Terms and Conditions.</span>
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts Section */}
        <div className="mt-16 lg:mt-20">
          <div className="flex justify-between gap-4  mb-8 lg:mb-16  items-end">
            <div className=" max-w-3xl  ">
              <h1 className="text-xl md:text-4xl lg:text-5xl  font-medium text-[#2C2C2C] lg:leading-[72px]  mb-3 md:mb-5">
                Related posts
              </h1>
              <p className="text-xs md:text-lg text-[#000000B2] ">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
            {/* <ResuableButton text="Load More"/> */}
            <button className="w-full sm:w-auto bg-black cursor-pointer text-white  px-6 text-sm rounded-full py-3 font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-1">
              Load More <MdArrowOutward className="text-xl " />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6">
            {sidePosts.map((post) => (
              <div
                key={post.title}
                className="flex gap-3 items-center   rounded-lg overflow-hidden"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-[150px] h-[150px]  rounded-2xl object-cover flex-shrink-0"
                />
                <div className="p-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center font-medium text-xs text-[#000] mb-1 gap-2">
                      <span className="py-1 px-2 rounded-md bg-[#EEE]">
                        category
                      </span>

                      <span>{post.readTime}</span>
                    </div>
                    <h4 className="text-base md:text-left  my-3 font-semibold ">
                      {post.title}
                    </h4>
                    {/* <p className="text-[#2C2C2C]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim...</p> */}
                  </div>
                  <a
                    href={post.link}
                    className="text-blue-600 text-sm hover:underline"
                  >
                    Read more{" "}
                    <ChevronRight
                      className="inline-block text-black"
                      size={18}
                    />
                  </a>
                </div>
              </div>
            ))}
            {sidePosts.map((post) => (
              <div
                key={post.title}
                className="flex gap-3 items-center   rounded-lg overflow-hidden"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-[150px] h-[150px]  rounded-2xl object-cover flex-shrink-0"
                />
                <div className="p-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center font-medium text-xs text-[#000] mb-1 gap-2">
                      <span className="py-1 px-2 rounded-md bg-[#EEE]">
                        category
                      </span>

                      <span>{post.readTime}</span>
                    </div>
                    <h4 className="text-base md:text-left  my-3 font-semibold ">
                      {post.title}
                    </h4>
                  </div>
                  <a
                    href={post.link}
                    className="text-blue-600 text-sm hover:underline"
                  >
                    Read more{" "}
                    <ChevronRight
                      className="inline-block text-black"
                      size={18}
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </Container>
  );
}
