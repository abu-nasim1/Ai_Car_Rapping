
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Download, TrendingUp, Eye, MousePointer, Car, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';

interface Lead {
      id: string;
      name: string;
      wrapStyle: string;
      style: string;
      location: string;
      date: string;
      expanded?: boolean;
      details?: {
            dateGenerated: string;
            carName: string;
            carAge: string;
            wrapStyle: string;
            background: string;
            phone: string;
            email: string;
            company: string;
            team: string;
            carImage?: string;
      };
}

const Leads: React.FC = () => {
      const [leads, setLeads] = useState<Lead[]>([
            {
                  id: '1',
                  name: 'John Doe',
                  wrapStyle: 'Galaxy Chrome with Yell...',
                  style: 'Matte',
                  location: 'New York',
                  date: 'Jan 11, 2050',
                  details: {
                        dateGenerated: 'Jan 11, 2050',
                        carName: 'Mercedes AMG GT',
                        carAge: '5+ Years',
                        wrapStyle: 'Galaxy Chrome',
                        background: '1',
                        phone: '123-456-78...',
                        email: 'john.doe@example.com',
                        company: 'Company name',
                        team: 'Team name',
                        carImage: '../src/assets/Placeholder-Image.png'
                  }
            },
            {
                  id: '2',
                  name: 'Full name',
                  wrapStyle: 'Company name',
                  style: '14',
                  location: 'Team name',
                  date: 'Jan 11, 2050'
            },
            {
                  id: '3',
                  name: 'Full name',
                  wrapStyle: 'Company name',
                  style: '14',
                  location: 'Team name',
                  date: 'Jan 11, 2050'
            },
            {
                  id: '4',
                  name: 'Full name',
                  wrapStyle: 'Company name',
                  style: '14',
                  location: 'Team name',
                  date: 'Jan 11, 2050'
            },
            {
                  id: '5',
                  name: 'Full name',
                  wrapStyle: 'Company name',
                  style: '14',
                  location: 'Team name',
                  date: 'Jan 11, 2050'
            },
            {
                  id: '6',
                  name: 'Full name',
                  wrapStyle: 'Company name',
                  style: '14',
                  location: 'Team name',
                  date: 'Jan 11, 2050'
            }
      ]);

      const [currentPage, setCurrentPage] = useState(1);
      const [activeCard, setActiveCard] = useState<string | null>(null);

      const toggleExpanded = (id: string) => {
            setLeads(leads.map(lead =>
                  lead.id === id ? { ...lead, expanded: !lead.expanded } : lead
            ));
      };

      const handleCardClick = (cardId: string) => {
            setActiveCard(activeCard === cardId ? null : cardId);
      };

      const StatCard: React.FC<{
            title: string;
            value: string;
            change: string;
            changeType: 'positive' | 'negative';
            icon: React.ReactNode;
            cardId: string;
      }> = ({ title, value, change, changeType, icon, cardId }) => (
            <div
                  onClick={() => handleCardClick(cardId)}
                  className={`bg-white rounded-lg border p-6  relative cursor-pointer transition-all duration-300  ${activeCard === cardId
                        ? 'border-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transform scale-105'
                        : 'border-gray-100 hover:border-gray-200'
                        }`}
            >
                  {activeCard === cardId && (
                        <div className="absolute inset-0.5 bg-white rounded-lg"></div>
                  )}
                  <div className="relative z-10">
                        <div className="relative z-10 flex justify-between items-start mb-4">
                              <div>
                                    <p className="text-md text-gray-900 mb-1">{title}</p>
                                    <p
                                          className={`text-2xl font-semibold ${activeCard === cardId
                                                ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent'
                                                : 'text-gray-900'
                                                } mt-auto lg:mt-6`}
                                    >
                                          {value}
                                    </p>

                              </div>
                              <div className={`rounded-full p-2 ${activeCard === cardId ? 'bg-black' : 'bg-black'}`}>
                                    {icon}
                              </div>

                        </div>
                        <div className="relative z-10 flex items-center -mt-4 gap-2">
                              <img className='mt-1' src="../src/assets/trending-up.png" alt="" />
                              <span className={`text-sm ${changeType === 'positive' ? 'text-gray-900' : 'text-red-500'}`}>
                                    {change}
                              </span>
                        </div>
                  </div>
            </div>
      );

      const TopStyleCard: React.FC = () => (
            <div
                  onClick={() => handleCardClick('style')}
                  className={`bg-white rounded-lg border p-6 cursor-pointer transition-all duration-300  ${activeCard === 'style'
                        ? 'border-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transform scale-105'
                        : 'border-gray-100 hover:border-gray-200'
                        }`}
            >
                  {activeCard === 'style' && (
                        <div className="absolute inset-0.5 bg-white rounded-lg"></div>
                  )}
                  <div className="relative z-10 flex justify-between items-start mb-4">
                        <div>
                              <p className="text-sm text-gray-900 mb-1">Top Style Request</p>
                              <p className="text-xl font-semibold text-gray-900 mt-auto lg:mt-8">Matte Black</p>
                        </div>
                        <div className={`rounded-full p-2 ${activeCard === 'style' ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500' : 'bg-black'}`}>
                              <Car className="w-5 h-5 text-white" />
                        </div>
                  </div>
                  <p className="relative z-10 text-sm text-gray-600 -mt-4">30% Of Requests</p>
            </div>
      );

      return (
            <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:-ml-10">
                  <div className="max-w-8xl mx-auto  ">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
                              <div>
                                    <h1 className="text-xl sm:text-2xl  text-gray-900 mb-1 sm:mb-2">Dashboard Overview</h1>
                                    <p className="text-sm sm:text-base text-gray-600">Welcome back, Apex Auto Wraps! Here's a quick look at your performance.</p>
                              </div>
                              <button className="bg-gray-800 text-white min-w-max px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-700 w-full sm:w-auto lg:w-84 h-full sm:h-auto lg:h-14 justify-center">
                                    <Download className="w-4 h-4" />
                                    <span className="text-sm sm:text-base">DOWNLOAD LEADS REPORT</span>
                              </button>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
                              <StatCard
                                    title="Total Leads"
                                    value="128"
                                    change="+12% Last Week"
                                    changeType="positive"
                                    icon={<TrendingUp className="w-5 h-5 text-white" />}
                                    cardId="leads"
                              />
                              <StatCard
                                    title="Widget Views"
                                    value="3,452"
                                    change="+8% Last Week"
                                    changeType="positive"
                                    icon={<Eye className="w-5 h-5 text-white" />}
                                    cardId="views"
                              />
                              <StatCard
                                    title="Engagements"
                                    value="943"
                                    change="+15% Last Week"
                                    changeType="positive"
                                    icon={<MousePointer className="w-5 h-5 text-white" />}
                                    cardId="engagements"
                              />
                              <TopStyleCard />
                        </div>

                        {/* Recent Leads Table */}
                        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                              <div className="p-4 sm:p-6 border-b border-gray-200">
                                    <h2 className="text-lg font-semibold text-gray-900">Recent Leads</h2>
                              </div>

                              <div className="overflow-x-auto">
                                    <table className="w-full">
                                          <thead className="bg-gray-50">
                                                <tr>
                                                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">Name</th>
                                                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">Wrap Style</th>
                                                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">Style</th>
                                                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">Location</th>
                                                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider">
                                                            <div className="flex items-center gap-1">
                                                                  Date
                                                                  <ChevronDown className="w-4 h-4" />
                                                            </div>
                                                      </th>
                                                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
                                                </tr>
                                          </thead>
                                          <tbody className="bg-white divide-y divide-gray-200">
                                                {leads.map((lead) => (
                                                      <React.Fragment key={lead.id}>
                                                            <tr className="hover:bg-gray-50">
                                                                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                                                                        <div className="flex items-center">
                                                                              <button
                                                                                    onClick={() => toggleExpanded(lead.id)}
                                                                                    className="mr-2 p-1 hover:bg-gray-100 rounded cursor-pointer"
                                                                              >
                                                                                    {lead.expanded ? (
                                                                                          <ChevronUp className="w-4 h-4 text-gray-400" />
                                                                                    ) : (
                                                                                          <ChevronDown className="w-4 h-4 text-gray-400" />
                                                                                    )}
                                                                              </button>
                                                                              <div className="text-sm font-medium text-gray-600">{lead.name}</div>
                                                                        </div>
                                                                  </td>
                                                                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                                                                        <div className="text-sm text-gray-600">{lead.wrapStyle}</div>
                                                                  </td>
                                                                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                                                                        <div className="text-sm text-gray-600">{lead.style}</div>
                                                                  </td>
                                                                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                                                                        <div className="text-sm text-gray-600">{lead.location}</div>
                                                                  </td>
                                                                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                                                                        <div className="text-sm text-gray-600">{lead.date}</div>
                                                                  </td>
                                                                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                                        <button className="text-black hover:text-gray-600">
                                                                              <MoreVertical className="w-5 h-5" />
                                                                        </button>
                                                                  </td>
                                                            </tr>

                                                            {lead.expanded && lead.details && (
                                                                  <tr>
                                                                        <td colSpan={6} className="px-4 sm:px-6 py-4 bg-gray-50">
                                                                              <div className="flex lg:grid  grid-cols-1 md:grid-cols-3  gap-4 sm:gap-6">
                                                                                    {/* First Column */}
                                                                                    <div className="space-y-3 sm:space-y-4">
                                                                                          <div>
                                                                                                <p className="text-xs text-gray-500 mb-1">Date Generated</p>
                                                                                                <p className="text-sm text-gray-900">{lead.details.dateGenerated}</p>
                                                                                          </div>
                                                                                          <div className="py-2 sm:py-4">
                                                                                                <p className="text-xs text-gray-500 mb-1">Wrap Style</p>
                                                                                                <p className="text-sm text-gray-900">{lead.details.wrapStyle}</p>
                                                                                          </div>
                                                                                          <div>
                                                                                                <p className="text-xs text-gray-500 mb-1">Phone</p>
                                                                                                <p className="text-sm text-gray-900">{lead.details.phone}</p>
                                                                                          </div>
                                                                                    </div>

                                                                                    {/* Second Column - Aligned with Galaxy Chrome with Yell... */}
                                                                                    <div className="space-y-3 sm:space-y-4 md:ml-auto lg:-ml-56">
                                                                                          <div>
                                                                                                <p className="text-xs text-gray-500 mb-1">Car Name</p>
                                                                                                <p className="text-sm text-gray-900">{lead.details.carName}</p>
                                                                                          </div>
                                                                                          <div className="py-2 sm:py-4">
                                                                                                <p className="text-xs text-gray-500 mb-1">Background</p>
                                                                                                <p className="text-sm text-gray-900">{lead.details.background}</p>
                                                                                          </div>
                                                                                          <div>
                                                                                                <p className="text-xs text-gray-500 mb-1">Email</p>
                                                                                                <p className="text-sm text-gray-900">{lead.details.email}</p>
                                                                                          </div>
                                                                                    </div>

                                                                                    {/* Third Column - Aligned with Matte */}
                                                                                    <div className="space-y-3 sm:space-y-4 md:ml-auto lg:-ml-76">
                                                                                          <div>
                                                                                                <p className="text-xs text-gray-500 mb-1">Car Age</p>
                                                                                                <p className="text-sm text-gray-900">{lead.details.carAge}</p>
                                                                                          </div>
                                                                                          <div className="py-2 sm:py-4">
                                                                                                <p className="text-xs text-gray-500 mb-1">Style</p>
                                                                                                <p className="text-sm text-gray-900">Matte</p>
                                                                                          </div>
                                                                                          <div>
                                                                                                <p className="text-xs text-gray-500 mb-1">Location</p>
                                                                                                <p className="text-sm text-gray-900">USA</p>
                                                                                          </div>
                                                                                    </div>

                                                                                    {/* Image Column */}
                                                                                    {lead.details.carImage && (
                                                                                          <div className="md:col-span-3 flex justify-center lg:justify-end lg:-mt-52 lg:mr-60 ">
                                                                                                <img
                                                                                                      src={lead.details.carImage}
                                                                                                      alt="Car"
                                                                                                      className="w-full sm:w-64 md:w-80 lg:w-100 h-auto sm:h-40 md:h-50 lg:h-50 object-cover rounded-lg"
                                                                                                />

                                                                                          </div>

                                                                                    )}


                                                                              </div>
                                                                        </td>
                                                                  </tr>
                                                            )}
                                                      </React.Fragment>
                                                ))}
                                          </tbody>
                                    </table>
                              </div>

                        </div>



                        {/* Updated Pagination - Outside the table */}
                      
                        <div className="flex items-center justify-between mt-6 w-full px-2 sm:px-0">
                              {/* Previous Button - Left */}
                              <button
                                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                    disabled={currentPage === 1}
                                    className="flex items-center px-3 py-2 cursor-pointer text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                              >
                                    <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                                    <span className="hidden sm:inline">Prev</span>
                              </button>

                              {/* Page Numbers - Center */}
                              <div className="flex items-center space-x-1 mx-2">
                                    {[1, 2, 3, 4].map((page) => (
                                          <button
                                                key={page}
                                                onClick={() => setCurrentPage(page)}
                                                className={`w-8 h-8 sm:w-10 sm:h-10 flex cursor-pointer items-center justify-center text-xs sm:text-sm font-medium rounded-full transition-colors ${currentPage === page
                                                            ? 'bg-black text-white'
                                                            : 'text-gray-700 hover:bg-gray-100'
                                                      }`}
                                          >
                                                {page}
                                          </button>
                                    ))}
                              </div>

                              {/* Next Button - Right */}
                              <button
                                    onClick={() => setCurrentPage(prev => Math.min(4, prev + 1))}
                                    disabled={currentPage === 4}
                                    className="flex items-center px-3 py-2 cursor-pointer text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                              >
                                    <span className="hidden sm:inline">Next</span>
                                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
                              </button>
                        </div>
                  </div>
            </div>

      );
};

export default Leads;



