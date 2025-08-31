
import phone from "../../assets/Bannerai/Frame 52.png"
import carImage from "../../assets/Bannerai/Frame 44.png"
export default function UploadSection() {
  const howItWorksData = [
    { title: "They Upload a Photo", desc: "Users can easily upload their own photos to get started with the design process. The interface makes it simple and intuitive." },
    { title: "They Choose to Type a Design", desc: " Alternatively, users can type in their design ideas and preferences to create something completely custom and unique." },
    { title: "They See the Magic", desc: " Our advanced AI technology transforms their input into stunning visual designs that exceed expectations." },
    { title: "You Get the Qualified Lead", desc: " Every interaction generates high-quality leads for your business, turning engagement into real opportunities." },
  ]
  return (

    <div className="  ">
      {/* Top Section - Mobile Workflow */}
      <div className="rounded-2xl  bg-white">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="">

            {
              howItWorksData.map(el => <div key={el.title} className="p-4 md:p-5 hover:bg-[#F5F5F5] transition-colors duration-500 cursor-pointer hover:border-b-gray-300 border-b-2 border-b-transparent ">
                <h3 className="text-xl md:text-3xl  font-semibold text-[#2C2C2C] mb-3 md:mb-4">{el.title}</h3>
                <p className="text-gray-600 md:text-lg leading-relaxed">
                  {el.desc}
                </p>
              </div>)
            }
          </div>

          {/* Right Content*/}
          <div className="flex justify-center lg:justify-end">
            <img src={phone} className="lg:max-w-[315px]" alt="Phone" />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="
         border-blue-300  rounded-2xl  bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl   font-semibold text-[#2C2C2C] mb-4">See It in Action</h2>
          <p className="text-[#000000B2] text-lg max-w-2xl mx-auto">
            Want to see how fast it really is? Watch the quick demo below to see the entire process from start to finish.
          </p>
        </div>

        {/* Desktop Interface */}
        <div className=" rounded-2xl  shadow-lg">



          <div className="bg-white rounded-xl   flex">

            <img src={carImage} alt="Car Image" className=" object-cover" />

          </div>


        </div>
      </div>
    </div>
  )
}
