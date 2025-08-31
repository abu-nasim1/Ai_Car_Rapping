import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#F5F5F5]  mt-8 text-sm ">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 md:justify-between md:items-start gap-4">
          {/*----------------  Left section - Logo & contact v---------------- */}
          <div>
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-purple-500 to-cyan-400">
                    wrap<span className="text-orange-500">my</span>ride.ai
                  </div>
            <div className="font-semibold mb-1">Contact:</div>
            <div>1800 123 4567</div>
            <a href="mailto:hello@wrapmyride.ai" className="underline">
              hello@wrapmyride.ai
            </a>
          </div>

          {/* Right section - links */}
          <div className="grid  md:grid-cols-2 gap-4  ">
            {/* ----------------- right 1st --------------------- */}
            <div className="space-y-1 text-[#2C2C2C] font-semibold">
              <Link to={'/how-it-works'} className="hover:underline block ">
                How It Works
              </Link>
              <Link to={'/wrap-shops'} className="hover:underline block ">
                For Wrap Shops
              </Link>
              <Link to={'/blogs'} className="hover:underline block ">
                Blogs
              </Link>
            </div>
{/* -------right----------------- */}
            <div className="space-y-1 text-sm text-[#2C2C2C] font-semibold">
               <Link to={'/pricing'} className="hover:underline block ">
                Pricing
              </Link>
               <Link to={'/about'} className="hover:underline block ">
                About
              </Link>
               <Link to={'/contact'} className="hover:underline block ">
                 Contact Us
              </Link>
        
            </div>
          </div>
        </div>

        {/* Divider */}
        {/* Comment6 added */}
        <div className="border-t  border-gray-300 my-4">


        </div>

        
        <div className="flex flex-col sm:flex-row   justify-between items-center text-xs">
          <div className="mb-2 sm:mb-0">
            © 2025 wrapmyride.ai. All rights reserved.
          </div>
          <div className="flex space-x-4">
            <a href="#" className="underline">
              Privacy Policy
            </a>
            <a href="#" className="underline">
              Terms of Service
            </a>
            <a href="#" className="underline">
              Cookies Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
