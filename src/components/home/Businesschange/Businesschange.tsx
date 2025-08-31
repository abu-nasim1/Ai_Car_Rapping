import leftBusiness from "../../../assets/Bannerai/busineschangeleft.png";
import rightBusiness from "../../../assets/Bannerai/businesschnageright.png";
import arrowicon from "../../../assets/icon/arrowicon.png";

const BusinessChange = () => {
  return (
    <section className="bg-white relative">
      <h2 className="mb-6 text-2xl md:ml-20 md:mb-20 text-[#2C2C2C] md:text-4xl
       font-semibold  ">
        How Your Business Changes
      </h2>
    
   <div className="flex flex-col gap-4 md:flex-row md:gap-0 lg:gap-0 items-stretch">


        {/*---------------  Before Section -----------------*/}
        <div className="flex-1 flex flex-col bg-[#f9f9f9] p-6 rounded-xl shadow-md  transition-all duration-300 hover:shadow-sky-400 hover:border-red-400  ">
          <h3 className="text-xl font-semibold mb-2 text-gray-800">Before</h3>
          <p className="text-[#000000B2] mb-6">
            Visitors browse your site,{" "}
            <span className="">ask for a quote</span>, and disappear.
          </p>
          <div className="border border-red-300 rounded-lg overflow-hidden mt-auto">     
            <img
              src={leftBusiness}
              alt="Before - Traditional Contact Form"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        {/*-------------- Divider Icon------------------------ */}
        <div className="hidden relative  md:flex items-center justify-center" style={{
    background: 'linear-gradient(270deg, rgba(255, 106, 61, 0) 0%, rgba(255, 106, 61, 0.08) 50%, rgba(201, 79, 203, 0.08) 50.03%, rgba(201, 79, 203, 0) 100%)'
  }}>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 relative z-20 rounded-full border border-slate-300 shadow-lg flex items-center justify-center bg-white">
              <img src={arrowicon} alt="Arrow icon" className="w-5 h-5" />
            </div>
            <div className="w-px h-fit bg-slate-300"></div>
          </div>
          <div className="w-1 h-full bg-white z-10 absolute top-0 left-1/2 -translate-x-1/2">
          </div>
        </div>


        {/*--------------- After Section ------------------*/}
        <div className="flex-1 flex flex-col bg-[#f9f9f9] p-6 rounded-xl shadow-md transition-all duration-300 hover:shadow-sky-400 hover:border-red-400  ">
          <h3 className="text-xl font-semibold mb-2 text-gray-800">
            <span className="text-[#f43f5e]">After</span>
          </h3>
          <p className="text-[#000000B2] mb-6">
            They upload their car photo, preview a wrap, and you get their
            contact info—ready to close the sale.
          </p>
          <div className="border border-indigo-300 rounded-lg overflow-hidden mt-auto">
            <img
              src={rightBusiness}
              alt="After - Interactive Wrap Tool"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default BusinessChange;
