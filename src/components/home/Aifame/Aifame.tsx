import { MdOutlineArrowOutward } from "react-icons/md";
import aiimage from "../../../assets/Bannerai/Frame 44.png";


const Aifame = () => {
  return (
    <div className="mt-4 flex flex-col items-center text-center md:mt-8">
      <h1 className="text-2xl mb-6  md:text-5xl lg:text-5xl font-semibold  text-[#2C2C2C]  md:mb-8">
        Visualize Wraps.Capture Leads. <br className="hidden md:block" />
        Close More Sales.
      </h1>

      <img
        className="object-cover w-full  rounded-md shadow-lg shadow-blue-300 mb-6 mt-4"
        src={aiimage}
        alt="AI Wrap Visualizer"
      />
{/* -------ai fram bottom----------- */}
     <div className="grid place-items-center mt-6 gap-4">
           <div className="text-base md:text-lg font-medium text-gray-800 mb-2 text-center max-w-md">
             <p>
               The AI-powered wrap visualizer built to turn traffic into paying
               customers for automotive wrap shops.
             </p>
           </div>
           {/* ---------button------------- */}
           <div className="relative group rounded-full p-[2px] bg-gradient-to-r
            from-pink-500 via-purple-500 to-blue-500">
             <button className="relative inline-flex items-center px-4 py-2
              text-sm 
             font-medium bg-white text-black rounded-full">
               <span className="flex items-center gap-2 cursor-pointer">
                 Book a Demo
                 <MdOutlineArrowOutward className="w-4 h-4 ml-2 transform transition-transform duration-300 group-hover:translate-x-1 hover:bg-amber-600" />
               </span>
             </button>
            
           </div>
         </div>
    </div>
  );
};

export default Aifame;
