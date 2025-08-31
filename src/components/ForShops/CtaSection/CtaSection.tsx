// CTASection.tsx
import { ArrowUpRight } from 'lucide-react'; 

const CTASection = () => {
  return (
   <div className=' py-15 bg-white   '>
     <div className=" bg-[#F5F5F5] text-center items-center p-8 rounded-3xl  ">
      <h2 className="text-2xl md:text-5xl font-bold text-[#000000]">
        Visualize. Capture. Close.
      </h2>
      <p className="text-base mt-4 md:text-lg text-[#2C2C2C] max-w-xl mx-auto">
        Stop chasing leads. Start closing them. Put the power of instant wrap previews to work for your shop today.
      </p>
      <div className="mt-8 flex justify-center gap-2 flex-wrap">
        {/* Sign Up Button */}
       <div className="p-[1px] rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 inline-block">
  <button className="px-6 py-2 text-sm font-medium rounded-full bg-white text-gray-800 hover:shadow-md transition-all w-full h-full">
    Sign Up
  </button>
</div>


        {/* Try Free Button */}
        <button className=" px-6 py-2 text-sm font-medium rounded-full bg-black text-white flex items-center gap-2 hover:bg-gray-800 transition-all">
          Try Free <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
   </div>
  );
};

export default CTASection;