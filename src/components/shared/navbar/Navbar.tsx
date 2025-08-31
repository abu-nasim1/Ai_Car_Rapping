import { useState } from "react";
import { MdOutlineArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";
import Container from "../../reusable/container/Container";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Container>
      <div className="pt-16 pb-6 sm:pb-14">
        <nav
          className="fixed top-0 left-0 p-4 w-full z-50 bg-[#FFFFFF] backdrop-blur-md border-b border-gray-200"
          aria-label="Global"
        >
          <div className="relative flex items-center justify-between sm:h-16 md:justify-center px-4">
            {/* Logo + Hamburger */}
            <div className="flex items-center flex-1 md:absolute md:inset-y-0 md:left-0">
              <div className="flex items-center justify-between w-full md:w-auto">
                <Link to="/" className="flex items-center">
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-purple-500 to-cyan-400">
                    wrap<span className="text-orange-500">my</span>ride.ai
                  </div>
                </Link>

                <div className="flex items-center -mr-2 md:hidden">
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="inline-flex items-center justify-center p-2 text-gray-400 bg-gray-50 rounded-md hover:text-black hover:bg-gray-100 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-50"
                    type="button"
                    aria-expanded={isOpen}
                  >
                    <span className="sr-only">Open main menu</span>
                    {isOpen ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Links */}
   <ul className="hidden md:flex md:space-x-8 text-black list-none text-base font-normal">
  {[
    { label: "How it works", to: "/how-it-works" },
    { label: "For Shops", to: "/for-shops" },
    { label: "Pricing", to: "/pricing" },
    { label: "About", to: "/about" },
    { label: "Blogs", to: "/blog" },
    { label: "Contact", to: "/contact" },
  ].map((item) => (
    <li key={item.to}>
      <Link
        to={item.to}
        className="relative inline-block transition duration-300 ease-in-out text-black hover:text-gray-900 active:scale-95 hover:scale-105"
      >
        {item.label}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 transition-all duration-300 ease-in-out group-hover:w-full"></span>
      </Link>
    </li>
  ))}
</ul>



            {/* Desktop Buttons */}
            <div className="hidden md:flex md:items-center md:space-x-2 md:absolute md:inset-y-0 md:right-0">
              <div className="inline-flex rounded-full shadow">
                <Link to="/auth" className="inline-flex items-center px-4 py-2 text-base text-gray-900 bg-white border border-transparent rounded-full cursor-pointer font-base hover:bg-gray-50 transition duration-300 ease-in-out">
                  Sign in
                </Link>
              </div>
              <div className="inline-flex rounded-full shadow">
                <Link
                  to="/try-free"
                  className="group inline-flex items-center justify-center px-4 py-2 text-base font-medium text-white bg-[#2C2C2C] border border-transparent rounded-full hover:bg-gray-800 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                >
                  Try free
                  <MdOutlineArrowOutward className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          {isOpen && (
            <div className="md:hidden mt-4 space-y-4 bg-white shadow rounded-lg p-4 transition duration-300 ease-in-out">
             <ul className="space-y-4 text-black list-none text-base font-normal">
  <li>
    <Link
      to="/how-it-works"
      className="relative group block w-fit text-black hover:text-gray-900 transition duration-300 ease-in-out"
    >
      How it works
      <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 transition-all duration-300 ease-in-out group-hover:w-full"></span>
    </Link>
  </li>
  <li>
    <Link
      to="/for-shops"
      className="relative group block w-fit text-black hover:text-gray-900 transition duration-300 ease-in-out"
    >
      For Shops
      <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 transition-all duration-300 ease-in-out group-hover:w-full"></span>
    </Link>
  </li>
  <li>
    <Link
      to="/pricing"
      className="relative group block w-fit text-black hover:text-gray-900 transition duration-300 ease-in-out"
    >
      Pricing
      <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 transition-all duration-300 ease-in-out group-hover:w-full"></span>
    </Link>
  </li>
  <li>
     <li>
    <Link
      to="/about"
      className="relative group block w-fit text-black hover:text-gray-900 transition duration-300 ease-in-out"
    >
      About
      <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 transition-all duration-300 ease-in-out group-hover:w-full"></span>
    </Link>
  </li>
    <Link
      to="/blog"
      target="_blank"
      rel="noopener noreferrer"
      className="relative group block w-fit text-black hover:text-gray-900 transition duration-300 ease-in-out"
    >
      Blog
      <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 transition-all duration-300 ease-in-out group-hover:w-full"></span>
    </Link>
  </li>
 
  <li>
    <Link
      to="/contact"
      className="relative group block w-fit text-black hover:text-gray-900 transition duration-300 ease-in-out"
    >
      Contact
      <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 transition-all duration-300 ease-in-out group-hover:w-full"></span>
    </Link>
  </li>
</ul>

              {/* Mobile buttons */}
              <div className="grid items-center grid-cols-1 gap-4 mt-4">
                <Link
                  to="/signin"
                  className="inline-flex w-fit items-center px-4 py-2 text-base text-gray-900 bg-white border border-transparent rounded-full cursor-pointer font-base hover:bg-gray-50 shadow transition duration-300 ease-in-out"
                >
                  Sign in
                </Link>
                <Link
                  to="/try-free"
                  className="group inline-flex items-center w-fit justify-center px-4 py-2 text-base font-medium text-white bg-[#2C2C2C] border border-transparent rounded-full hover:bg-gray-800 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                >
                  Try free
                  <MdOutlineArrowOutward className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          )}
        </nav>
      </div>
    </Container>
  );
};

export default Navbar;
