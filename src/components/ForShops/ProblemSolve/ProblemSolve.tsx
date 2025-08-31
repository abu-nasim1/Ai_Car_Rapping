
import ReusableText from "@/utils/ReusableText";
import leftProblem from "../../../assets/forshops/leftproblem.png"
import rightProblem from "../../../assets/forshops/rightproblem.png"
const ProblemSolve = () => {
  return (
    <div className="py-15">
       {/*   text section */}
 

        <ReusableText title=" Your Problems, Solved."
          desc=" We understand the daily challenges of running a wrap business. Our tool was designed to fix them.">
    </ReusableText>
        {/* ---------  main feature image part-------- */}
         <div className="flex flex-col bg-[#ffffffff] md:flex-row lg:gap-2 sm:gap-4 items-stretch">
        {/* ------------Before Sectio-------------------- */}
        <div className="flex-1 flex flex-col  p-6 rounded-xl  ">
          <h3 className="text-2xl font-medium mb-2 text-gray-800">The Old Way</h3>
          <p className="text-[#2C2C2C] mb-6">
            Visitors browse your site,{" "}
            <span className="">ask for a quote</span>, and disappear.
          </p>
          <div className=" rounded-lg overflow-hidden mt-auto">
            <img
              src={leftProblem}
              alt="Before - Traditional Contact Form"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>                   

        {/*--------- After Section ----------------*/}
        <div className="flex-1 flex flex-col bg-[#ffffff] p-6 rounded-xl  ">
          <h3 className="text-2xl font-medium mb-2 text-gray-800">
          <span className="bg-[linear-gradient(89.98deg,#FF6A3D_9.64%,#C94FCB_29.37%,#3F51B5_47.39%,#00BCD4_68.67%)] bg-clip-text text-transparent">
  The wrapmyride.ai Way.
</span>

          </h3>
          <p className="text-gray-600 mb-6">
            They upload their car photo, preview a wrap, and you get their
            contact info—ready to close the sale.
          </p>
          <div className="border border-indigo-300 rounded-lg overflow-hidden mt-auto">
            <img
              src={rightProblem}
              alt="After - Interactive Wrap Tool"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </div>

      </div>
  
  )
}

export default ProblemSolve;