import ResuableButton from "@/utils/ResuableButton";
import bg from "../../assets/howitworks/preview_image.jpg"
export default function PromotionalSection() {
  return (
  
      <div  className="relative max-w-5xl mx-auto overflow-hidden rounded-2xl  p-8  md:p-10 lg:p-12 text-white">
        <div className=" max-w-xl relative z-20">
          <h3 className="text-3xl md:text-4xl lg:text-5xl lg:leading-[72px] font-medium text-black/90 mb-4 lg:mb-6">
            Ready to Turn Previews into Profits?
          </h3>
         
          <p className="text-[#000000B2] mb-8 lg:mb-12 max-w-md">
            Transform your design previews into a profitable business with our
            comprehensive platform and tools.
          </p>
          <div className="flex gap-4">
           <ResuableButton text="Try It Free"/>
             <button
                  
                  className="bg-white cursor-pointer text-black px-6 text-sm rounded-full py-3  font-medium hover:bg-gray-100 transition-colors"
                >
                  Book a Demo
                </button>
          </div>
        </div>
        <div className="absolute inset-0 z-10 bg-white/40">

        </div>
         <img className="absolute inset-0 w-full h-full object-cover" src={bg} />

       
      </div>
  )
}
