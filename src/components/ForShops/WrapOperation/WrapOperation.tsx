
import operation1 from "../../../assets/forshops/operation1.jpg";
import operation2 from "../../../assets/forshops/operation2.jpg";
import operation3 from "../../../assets/forshops/operation3.jpg";

const OperationSection = () => {
  return (
    <div className="py-15 lg:space-y-20 ">
     
        {/* Text section */}
      
        <div className=" lg:max-w-3xl lg:pl-20 mb-12 lg:mb-16 ">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-[#2C2C2C] md:leading-[60px] lg:leading-[65px] mb-5 md:mb-6">
          Perfect for Every Wrap <br /> Operation.
          </h1>
          <p className=" text-base md:text-lg text-[#000000B2] max-w-[700px] ">
          Whether you have a large garage or work out of a van, our tool is built to scale with you.
          </p>
        </div>

        {/*-------------- Card grid operation----------------- */}
        <div className=" flex md:flex-row flex-col justify-between items-start gap-8 md:grid-cols-3">
          {/* First card - Big */}
          <div className="bg-[#F5F5F5] rounded-xl shadow hover:shadow-md transition-shadow p-6 flex flex-col ">
            <h3 className="text-2xl font-medium text-gray-800 mb-2">Mobile Installer</h3>
            <p className="text-[#2C2C2C] mb-4">
              Add the visualizer to your Linktree or social bio. Capture leads and schedule jobs before you even roll out to the site.
            </p>
            <div className="mt-auto">
              <img
                src={operation1}       
                alt="Mobile Installer"
                className="rounded-lg object-cover w-full h-[350px]"
              />
            </div>
          </div>

          {/* Second card - Medium */}
          <div className="bg-[#F5F5F5] rounded-xl shadow hover:shadow-md transition-shadow p-6 flex flex-col 
          ">
            <h3 className="text-2xl font-medium text-gray-800 mb-2">Local Brick-and-Mortar</h3>
            <p className="text-[#2C2C2C] mb-4">
              Drive foot traffic and website visitors to your visualizer. Convert local interest into booked appointments on the spot.
            </p>
            <div className="mt-auto">
              <img
                src={operation2}
                alt="Local Brick-and-Mortar"
                className="rounded-lg object-cover w-full h-[250px]"
              />
            </div>
          </div>

          {/* Third card - Small */}
          <div className="bg-[#F5F5F5] rounded-xl shadow hover:shadow-md transition-shadow p-6 flex flex-col ">
            <h3 className="text-2xl font-medium text-gray-800 mb-2">Franchise / Multi-Location</h3>
            <p className="text-[#2C2C2C] mb-4">
              White-label the tool for a consistent brand experience. Track performance and leads across every location from one central hub.
            </p>
            <div className="mt-auto">
              <img
                src={operation3}
                alt="Franchise / Multi-Location"
                className="rounded-lg object-cover w-full h-[200px]"
              />
            </div>
          </div>
        </div>
      </div>
   
  );
};

export default OperationSection;
