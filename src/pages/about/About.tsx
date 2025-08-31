import Container from "@/components/reusable/container/Container";
import heroImage from "../../assets/about/about.png";
import car1 from "../../assets/about/about2.jpg";
import bg from "../../assets/about/about-hero.jpg";
import ResuableButton from "@/utils/ResuableButton";
import car2 from "../../assets/about/car2.jpg";
import ReusableText from "@/utils/ReusableText";
// import { ArrowRight } from "lucide-react";
const About = () => {
  return (
    <Container>
      <div className="space-y-12   lg:space-y-[150px] ">
        <div>
          <ReusableText classname="pr-12" title="  Designed by Marketers. Built for Wrap Shops." desc="We don't just build software. We build growth engines for
              businesses like yours." />
          {/* <div className=" lg:max-w-3xl lg:pl-20 mb-12 lg:mb-16 ">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#2C2C2C] leading-[45px] md:leading-[60px] lg:leading-[65px] mb-5 md:mb-6">
              Designed by Marketers. <br /> Built for Wrap Shops.
            </h1>
            <p className="text-lg text-[#000000B2] max-w-[700px] ">
              We don't just build software. We build growth engines for
              businesses like yours.
            </p>
          </div> */}
          <div className=" w-full">
            <img src={heroImage} alt="Hero Image" className="w-full object-cover" />
          </div>
        </div>

        {/* Story Section */}
        <section className=" bg-white">
          <div className="">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl lg:leading-[72px] font-semibold text-[#2C2C2C] mb-6">
                  The Story Behind the Visualizer
                </h2>
                <p className="text-[#000000B2] mb-3 lg:mb-5">
                  The idea for WrapMyRide.ai wasn't born in a boardroom. It was
                  born from countless conversations with shop owners just like
                  you.
                </p>
                <p className="text-[#000000B2] mb-3 lg:mb-5">
                  Working with dozens of automotive businesses through our
                  parent company, Proven ROI, we saw the same challenge again
                  and again: talented shops were losing good sales over one
                  simple hurdle.
                </p>
                <p className="text-[#000000B2] mb-3 lg:mb-5">
                  That moment when a potential client loves your work but can’t
                  quite picture the final look on their own car. That pause is
                  where deals go to die. We knew there had to be a better way
                  than spending hours on unpaid mockups for leads that might go
                  cold.
                </p>
                <p className="text-[#000000B2] mb-3 lg:mb-5">
                  So we built it. We created WrapMyRide.ai to close that
                  gap—turning a customer’s imagination into a powerful sales
                  tool for your shop.
                </p>
              </div>
              <div className="relative">
                <img
                  src={car1}
                  alt="Green wrapped BMW"
                  className="w-full  lg:h-[500px] object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </section>


        {/* Our Mission */}
        <div className=" py-17 px-3  relative  flex justify-center items-center">
          <img
            className="absolute inset-0 w-full h-full object-cover rounded-md "
            src={car2}
          />
          <div className="absolute inset-0 bg-black/20 rounded-md "></div>
          <div className="relative z-10  text-white">
            <h1 className="text-3xl md:text-4xl lg:text-[52px] text-[#F5F5F5] text-center font-medium  mb-5">
              Our Mission
            </h1>
            <p className="text-lg text-center max-w-lg mx-auto ">
              Our mission is to help automotive wrap shops grow by turning their
              traffic into booked installs.
            </p>
          </div>
        </div>


        {/* We Believe Section */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl   font-semibold text-[#2C2C2C] mb-4">
              What We Believe In
            </h2>
            <p className="text-[#000000B2] text-lg max-w-2xl mx-auto">
              Our mission drives everything we build. It's built on three core
              values.
            </p>
          </div>
          <div className="grid grid-cols-1 max-w-6xl mx-auto md:grid-cols-3 gap-8">
            {/* Simplicity is Power */}
            <div className=" bg-gradient-to-r hover:shadow-2xl hover:scale-105 shadow-[#FDC8BE] transition-all duration-300 from-[#FDC8BE] via-[#F4C4D5] to-[#EDC0E8] rounded-lg p-6 ">
              <h3 className="text-xl md:text-2xl font-medium text-[#000] mb-3">
                Simplicity is Power
              </h3>
              <p className=" text-[#2C2C2C] leading-relaxed">
               Great technology should feel invisible. Our tools are designed to be easy to install and effortless to use, so you can focus on your craft, not on code.
              </p>
            </div>

            {/* Results are Everything */}
            <div className=" bg-gradient-to-r hover:shadow-2xl hover:scale-105 shadow-[#B0BFDF] transition-all duration-300 from-[#B0BFDF] via-[#A8CEE4] to-[#A0DCE8] rounded-lg p-6">
              <h3 className="text-xl md:text-2xl font-medium text-[#000] mb-3">
                Results are Everything
              </h3>
              <p className="text-[#2C2C2C] leading-relaxed">
                We’re obsessed with one metric: your growth. Our success is measured by the number of qualified leads we generate and the booked installs we help you close.

              </p>
            </div>

            {/* Partnership over Product */}
            <div className=" bg-gradient-to-r hover:shadow-2xl hover:scale-105 shadow-[#AFEDDB] transition-all duration-300 from-[#AFEDDB] via-[#D2D9C8] to-[#F0C8B8] rounded-lg p-6">
              <h3 className="text-xl md:text-2xl font-medium text-[#000] mb-3">
                Partnership over Product
              </h3>
              <p className="text-[#2C2C2C] leading-relaxed">
            We see ourselves as your strategic partners. We provide the tools, support, and expertise to help you win in a competitive market. Your success is our success.

              </p>
            </div>
          </div>
        </div>


      {/* Grow Business Section */}
      <div className="bg-gradient-to-r from-[#FF6A3D] via-[#C94FCB] to-[#00BCD4] p-px rounded-2xl">

        <div className="relative overflow-hidden  flex flex-col md:flex-row justify-between items-center rounded-2xl  p-8  md:p-10 lg:p-12 text-white">
          <div className=" max-w-[650px] relative z-20">
            <h3 className="text-2xl md:text-4xl lg:text-5xl lg:leading-[72px] font-semibold text-[#2C2C2C] mb-4 lg:mb-6">
              Let's Grow Your Business, Together.
            </h3>

            <p className="text-[#000000B2] mb-8 lg:mb-12 max-w-md">
              We’re here to help you stop chasing leads and start closing them.
              Schedule a quick walkthrough to see how WrapMyRide.ai can work for
              you.
            </p>
          </div>
          <div className="flex relative z-20 gap-4">
            <ResuableButton text="Try It Free" />
            <button className="bg-white cursor-pointer text-black px-6 text-sm rounded-full py-3  font-medium hover:bg-gray-100 transition-colors">
              Book a Demo
            </button>
          </div>
          <div className="absolute inset-0 z-10 bg-white/40"></div>
          <img
            className="absolute inset-0 w-full h-full object-cover"
            src={bg}
          />
        </div>
      </div>
      </div>
    </Container>
  );
};

export default About;
