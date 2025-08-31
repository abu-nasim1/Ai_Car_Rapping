
import { HelpCircle, Settings, Settings2, Users } from "lucide-react";
import { HiDocumentReport } from "react-icons/hi";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
      const navigate = useNavigate();
      const location = useLocation();

      const topMenuItems = [
            {
                  id: 'leads',
                  label: 'Leads',
                  icon: Users,
                  path: '/partner-dashboard'
            },
            {
                  id: 'widget',
                  label: 'Widget Setting',
                  icon: Settings2,
                  path: '/partner-dashboard/widget-setting'
            },
            {
                  id: 'reports',
                  label: 'Reports',
                  icon: HiDocumentReport,
                  path: '/partner-dashboard/report'
            },
      ];

      const bottomMenuItems = [
            { id: 'support', label: 'Support', icon: HelpCircle, path: '/support' },
            { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
      ];

      const isActive = (path: string) => {
            return location.pathname === path ||
                  (path === '/partner-dashboard' &&
                        location.pathname.startsWith('/partner-dashboard') &&
                        !location.pathname.includes('widget-setting') &&
                        !location.pathname.includes('report'));
      };

      return (
            <div className="h-full min-h-screen w-16 lg:w-64 bg-white border-r border-gray-200 flex flex-col transition-all duration-300">
                  <div className="p-2 lg:p-4 flex-1">
                        <div className="mb-8">
                              {topMenuItems.map((item) => (
                                    <div
                                          key={item.id}
                                          className={`flex items-center justify-center lg:justify-start space-x-0 lg:space-x-3 p-2 lg:px-4 lg:py-3 rounded-full cursor-pointer transition-colors ${isActive(item.path) ? 'bg-gray-900 text-white' : 'text-gray-700'
                                                }`}
                                          onClick={() => navigate(item.path)}
                                          title={item.label}
                                    >
                                          <item.icon className="w-5 h-5" />
                                          <span className="hidden lg:block font-medium">{item.label}</span>
                                    </div>
                              ))}
                        </div>
                  </div>

                  <div className="p-2 lg:p-4 border-t border-gray-200">
                        {bottomMenuItems.map((item) => (
                              <div
                                    key={item.id}
                                    className={`flex items-center justify-center lg:justify-start space-x-0 lg:space-x-3 p-2 lg:px-4 lg:py-3 rounded-full cursor-pointer transition-colors ${isActive(item.path) ? 'bg-gray-900 text-white' : 'text-gray-700'
                                          }`}
                                    onClick={() => navigate(item.path)}
                                    title={item.label}
                              >
                                    <item.icon className="w-5 h-5" />
                                    <span className="hidden lg:block font-medium">{item.label}</span>
                              </div>
                        ))}
                  </div>
            </div>
      );
};

export default Sidebar;
