
import swapbg from "../../../assets/Bannerai/swapbg.jpg";
import ResuableButton from "@/utils/ResuableButton";

const WrapsCTASection = () => {
  return (
   <div className="py-4 px-4 md:py-10">
     <section className="relative  rounded-xl overflow-hidden min-h-[400px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 -right-60 bg-cover -top-40 bg-no-repeat"
        style={{
          backgroundImage: `url(${swapbg})`, 
        }}
      />

      {/* Optional: Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#f5e7b480] via-[#fef6d780] to-[#1b3b3280] z-0" />

      {/* Content */}                   
      <div className="relative z-10 p-6 md:p-14 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Text Section */}
        <div className="max-w-2xl">
          <h2 className="text-xl  md:text-5xl font-bold text-gray-900 leading-tight">
            Let Your Wraps Sell <br className="hidden md:block" />
            Themselves.
          </h2>
          <p className="text-[#000000B2] break-normal mt-6 text-base md:text-lg">
            Don’t just bring in traffic—turn it into booked installs.
            <br /> Start free or schedule a walkthrough to see how easy it is to add
            <br />
            wrapmyride.ai to your shop.
          </p>
        </div>

        {/* Buttons */}
     <div className="gap-2 grid md:flex md:gap-4 ">
           <ResuableButton text="Try It Free"/>
             <button
                  
                  className="bg-white cursor-pointer text-black px-6 text-sm rounded-full py-3  font-medium hover:bg-gray-100 transition-colors"
                >
                  Book a Demo
                </button>
          </div>
      
      </div>
    </section>
   </div>
  );
};

export default WrapsCTASection;
