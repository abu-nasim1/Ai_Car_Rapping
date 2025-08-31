
import { Bell, ChevronDown, Search, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
      const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

      return (
            <nav className="bg-white border-b border-gray-200 px-4 py-3 md:px-6">
                  <div className="flex items-center justify-between">
                        {/* Left side - logo and shop */}
                        <div className=" items-center space-x-4">
                              <div className="flex items-center">
                                    <img
                                          src="../src/assets/wrap_my_ride_logo.png"
                                          alt="Wrap My Ride Logo"
                                          className="h-8 w-auto"
                                    />
                              </div>
                             
                              <span className="hidden md:inline text-gray-600 text-md">Shop</span>
                        </div>

                        {/* Search bar - centered on desktop */}
                        <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2">
                              <div className="relative w-64 lg:w-136">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <input
                                          type="text"
                                          placeholder="Search"
                                          className="pl-10 pr-4 py-2 w-full h-12 border bg-gray-100 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                              </div>
                        </div>

                        {/* Right side - icons and profile (hidden on mobile) */}
                        <div className="hidden md:flex items-center space-x-6">
                              <Bell className="w-5 h-5 text-gray-800 cursor-pointer hover:text-gray-600" />

                              <div className="flex items-center space-x-2 cursor-pointer group">
                                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition">
                                          <span className="text-gray-600 text-sm font-medium">CW</span>
                                    </div>
                                    <span className="text-gray-800 font-medium">Car Wrap</span>
                                    <ChevronDown className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition" />
                              </div>
                        </div>

                        {/* Mobile menu button - only shows on small screens */}
                        <div className="md:hidden flex items-center">
                              <button
                                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                    className="text-gray-600 hover:text-gray-800 focus:outline-none"
                                    aria-label="Toggle menu"
                              >
                                    {isMobileMenuOpen ? (
                                          <X className="w-6 h-6" />
                                    ) : (
                                          <Menu className="w-6 h-6" />
                                    )}
                              </button>
                        </div>
                  </div>

                  {/* Mobile menu - appears below on small screens */}
                  {isMobileMenuOpen && (
                        <div className="md:hidden mt-3 space-y-3 pb-3">
                              <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <input
                                          type="text"
                                          placeholder="Search"
                                          className="pl-10 pr-4 py-2 w-full h-10 border bg-gray-100 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                              </div>

                              <div className="pt-1">
                                    <div className="flex items-center justify-between">
                                          <button className="flex items-center space-x-2 text-gray-800 hover:text-blue-600 transition">
                                                <Bell className="w-5 h-5" />
                                                <span>Notifications</span>
                                          </button>

                                          <button className="flex items-center space-x-2 text-gray-800 hover:text-blue-600 transition">
                                                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                                                      <span className="text-gray-600 text-sm font-medium">CW</span>
                                                </div>
                                                <span className="font-medium">Car Wrap</span>
                                                <ChevronDown className="w-5 h-5" />
                                          </button>
                                    </div>

                                    <div className="mt-3 pt-3 border-t border-gray-200">
                                          <button className="w-full text-left py-2 px-2 text-gray-600 hover:bg-gray-50 rounded">
                                                Shop
                                          </button>
                                    </div>
                              </div>
                        </div>
                  )}
            </nav>
      );
};

export default Navbar;