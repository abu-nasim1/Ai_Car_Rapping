import { FiDownload, FiShare2, FiUpload, FiArrowUp } from "react-icons/fi";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { FaAirbnb } from "react-icons/fa";
import { MdNavigateNext } from "react-icons/md";
import Banneraicar1 from "../../../assets/Bannerai/bannercarai1.png";
import coloricon1 from "../../../assets/icon/ball1.png";
import coloricon2 from "../../../assets/icon/ball2.png";
import coloricon3 from "../../../assets/icon/ball3.png";
import coloricon4 from "../../../assets/icon/ball4.png";
// @ts-ignore
import BookDemoButton from "./Bookmarbutton";

const Bannerai = () => {
  return (
    <div className="relative p-2 rounded-lg">
      <div className="bg-[#F5F5F5] shadow-sky-200 rounded-2xl p-4 shadow-lg relative overflow-hidden">
        {/* Gradient bottom shadow bar */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF6A3D] via-[#FD71FF] via-40% to-[#5D76FF] rounded-b-1xl"></div>

        {/* Top bar */}
        <div className="flex flex-wrap bg-white p-2 rounded-lg justify-between items-center mb-4 gap-2">
          <div className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-purple-500 to-blue-500">
            wrap<span className="text-orange-500">my</span>ride.ai
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 bg-white rounded-full shadow hover:bg-gray-100">
              <FiDownload className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 bg-white rounded-full shadow hover:bg-gray-100">
              <FiShare2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-col lg:flex-row items-stretch min-h-[200px] gap-4">
          {/* Material selector + menu */}
          <div className="flex lg:w-16 flex-row lg:flex-col justify-between items-center space-y-0 lg:space-y-3 gap-3 lg:gap-0">
            <div className="flex flex-row lg:flex-col items-center bg-white p-2 rounded-2xl space-x-3 lg:space-x-0 lg:space-y-3">
              {[coloricon1, coloricon2, coloricon3, coloricon4].map((icon, idx) => (
                <img
                  key={idx}
                  src={icon}
                  alt={`Material ${idx + 1}`}
                  className="w-10 h-10 rounded-full cursor-pointer shadow"
                />
              ))}
              <button className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center">
                <MdNavigateNext className="w-5 h-5" />
              </button>
            </div>
            <button className="p-2 bg-white rounded-full shadow hover:bg-blue-700 hover:text-white">
              <HiOutlineMenuAlt3 className="w-5 h-5 text-black" />
            </button>
          </div>

          {/* Divider (hidden on mobile) */}
          <div
            className="hidden lg:block w-[2px] h-auto mx-3"
            style={{
              background: `linear-gradient(
                to bottom,
                #FFFC0000 0%,
                #FFFC0014 30%,
                #BC010A14 100%
              )`
            }}
          ></div>

          {/* Car image + inputs */}
          <div className="flex-1 border-l-0 lg:border-l-2 border-yellow-400/25 p-2 pl-0 lg:pl-4 flex flex-col justify-between">
            <div className="flex justify-center">
              <img
                src={Banneraicar1}
                alt="Car wrap preview"
                className="w-full max-w-full md:max-w-2xl object-contain"
              />
            </div>

            <div className="flex flex-col sm:flex-row bg-white p-2 rounded-2xl items-center mt-3 space-y-2 sm:space-y-0 sm:space-x-2">
              <button className="flex items-center space-x-2 p-3 rounded-full bg-[#F5F5F5] text-black shadow hover:opacity-90">
                <FaAirbnb className="w-5 h-5" />
              </button>
              <button className="flex items-center space-x-1 px-4 py-2 rounded-full bg-[#F5F5F5] text-black shadow hover:opacity-90">
                <FiUpload className="w-5 h-5" />
                <span>Upload Car Photo</span>
              </button>
              <input
                type="text"
                placeholder="Describe the wrap style"
                className="flex-1 w-full sm:w-auto px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="p-2 bg-[#2C2C2C] rounded-full shadow hover:bg-blue-700">
                <FiArrowUp className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* ----bookmark demo--- */}

      <div className="flex justify-center mt-4">

        <BookDemoButton />
      </div>

      <div>

      </div>

    </div>
  );
};

export default Bannerai;
