import Businessgroth from "../../../assets/forshops/businessGroth.jpg";
import lead from "../../../assets/icon/lead.png";
import higlight from "../../../assets/icon/highlight.png";
import valuetime from "../../../assets/icon/valueTime.png";
import { MdArrowOutward } from "react-icons/md";

export default function BusinessGroth() {
  return (
    <section className="py-16">
      {/* ---------- Text Area ---------- */}
      <div className="lg:pl-20 mb-6 lg:mb-8">
        <div className="mb-4 lg:mb-6">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-gray-900">
            The Result? <br />
            Real Business Growth.
          </h2>
        </div>

        <div className="mb-4 lg:mb-6">
          <p className="text-base md:text-lg text-[#000000B2] max-w-[700px]">
            wrapmyride.ai isn’t just a cool tool. It’s an engine for your business that delivers measurable results.
          </p>
        </div>

        <div>
          <button className="text-base md:text-lg bg-gray-900 cursor-pointer text-white px-6 py-3 rounded-full md:font-medium flex items-center 
          gap-2 hover:bg-gray-800 transition-colors">
            Start Today For Free
            <MdArrowOutward className="w-4 h-4 ml-2  transform transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* ---------- Features + Image Section ---------- */}
      <div className="">
        {/* ---------- Feature Cards ---------- */}
        <div className="mt-10 pb-[350px] xl:pb-0 relative grid md:grid-cols-3 gap-4  ">
          {/* Feature 1 */}
          <div className="bg-[#F5F5F5] h-60 rounded-xl p-6 flex flex-col gap-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]">
            <div className="w-12 h-12 flex items-center justify-center">
              <img src={lead} alt="More Qualified Leads" className="w-6 h-6 brightness-110" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-medium text-[#000000] md:text-2xl mb-1">More Qualified Leads</h4>
              <p className="text-base text-[#2C2C2C] font-normal leading-relaxed">
                Stop talking to tire kickers. Engage prospects who have already seen and approved the final look on their own vehicle.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-[#F5F5F5] h-60 rounded-xl p-6 flex flex-col gap-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]">
            <div className="w-12 h-12  flex items-center justify-center">
              <img src={higlight} alt="Higher Close Rates" className="w-6 h-6 brightness-110" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-medium text-[#000000] md:text-2xl mb-1">Higher Close Rates</h4>
              <p className="text-base text-[#2C2C2C] font-normal leading-relaxed">
                Visual proof is the ultimate sales tool. Turn curiosity into a confirmed, booked installation.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="bg-[#F5F5F5] h-60 rounded-xl p-6 flex flex-col gap-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]">
            <div className="w-12 h-12  flex items-center justify-center">
              <img src={valuetime} alt="More Billable Hours" className="w-6 h-6 brightness-110" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-medium text-[#000000] md:text-2xl mb-1">More Billable Hours</h4>
              <p className="text-base text-[#2C2C2C] font-normal leading-relaxed">
                Free up your team from mockups and quotes, and focus their time on what generates revenue.
              </p>
            </div>
          </div>

          {/* Image section */}
              <div className=" absolute overflow-hidden xl:-right-[600px] bottom-0 lg:bottom-0">
          <img
            src={Businessgroth}
            alt="Luxury car showcasing premium business results"
            className="rounded-xl w-xl h-[300px] object-cover  transition-transform duration-300 hover:scale-105"
          />
        </div>
        </div>

       
    
      </div>
    </section>
  );
}
