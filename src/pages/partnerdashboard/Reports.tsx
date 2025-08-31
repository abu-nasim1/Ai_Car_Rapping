import calendarIcon from "@/assets/icon/calendar.svg";
import downloadIcon from "@/assets/icon/download.svg";
import fileIcon from "@/assets/icon/file.svg";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  MoreVertical,
} from "lucide-react";
import { useState } from "react";

export default function Reports() {
  const [businessLogo, setBusinessLogo] = useState("Leads Report");
  const [quickSelect, setQuickSelect] = useState("Last 30 days");
  const [startDate, setStartDate] = useState("2025-04-17");
  const [endDate, setEndDate] = useState("2025-05-17");
  const [includeDetails, setIncludeDetails] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRow] = useState(0);
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);

  const recentExports = [
    {
      name: "John Doe",
      wrapStyle: "Galaxy Chrome with Yell...",
      style: "Matte",
      location: "Team name",
      date: "Jan 11, 2050",
    },
    {
      name: "Full name",
      wrapStyle: "Company name",
      style: "14",
      location: "Team name",
      date: "Jan 11, 2050",
    },
    {
      name: "Full name",
      wrapStyle: "Company name",
      style: "14",
      location: "Team name",
      date: "Jan 11, 2050",
    },
    {
      name: "Full name",
      wrapStyle: "Company name",
      style: "14",
      location: "Team name",
      date: "Jan 11, 2050",
    },
    {
      name: "Full name",
      wrapStyle: "Company name",
      style: "14",
      location: "Team name",
      date: "Jan 11, 2050",
    },
    {
      name: "Full name",
      wrapStyle: "Company name",
      style: "14",
      location: "Team name",
      date: "Jan 11, 2050",
    },
  ];

  interface CustomCalendarProps {
    date: string;
    onChange: (date: string) => void;
    onClose: () => void;
    isVisible: boolean;
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const CustomCalendar = ({
    date,
    onChange,
    onClose,
    isVisible,
  }: CustomCalendarProps) => {
    const [currentMonth, setCurrentMonth] = useState(new Date(date));
    const selectedDate = new Date(date);

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const daysInMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + 1,
      0
    ).getDate();
    const firstDayOfMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      1
    ).getDay();

    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }

    interface HandleDateClick {
      (day: number): void;
    }

    const handleDateClick: HandleDateClick = (day) => {
      const newDate = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day
      );
      const dateString = newDate.toISOString().split("T")[0];
      onChange(dateString);
      onClose();
    };

    interface NavigateMonth {
      (direction: number): void;
    }

    const navigateMonth: NavigateMonth = (direction) => {
      const newMonth = new Date(currentMonth);
      newMonth.setMonth(currentMonth.getMonth() + direction);
      setCurrentMonth(newMonth);
    };

    if (!isVisible) return null;

    return (
      <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 p-4 z-50 w-80">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          </button>
          <h3 className="text-lg font-semibold text-gray-900">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h3>
          <button
            onClick={() => navigateMonth(1)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
            <div
              key={day}
              className="text-center text-xs font-medium text-gray-500 py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => {
            if (day === null) {
              return <div key={index} className="h-10"></div>;
            }

            const isSelected =
              day === selectedDate.getDate() &&
              currentMonth.getMonth() === selectedDate.getMonth() &&
              currentMonth.getFullYear() === selectedDate.getFullYear();

            const isToday =
              day === new Date().getDate() &&
              currentMonth.getMonth() === new Date().getMonth() &&
              currentMonth.getFullYear() === new Date().getFullYear();

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                className={`h-10 w-10 rounded-lg text-sm font-medium transition-all hover:bg-blue-50 hover:text-blue-600 ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-lg"
                    : isToday
                    ? "bg-blue-100 text-blue-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
          <button
            onClick={() => {
              const today = new Date().toISOString().split("T")[0];
              onChange(today);
              onClose();
            }}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            Today
          </button>
          <button
            onClick={onClose}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
    <div className="bg-white p-6">
      <h1 className="text-2xl font-normal mb-6">Configure Your Report</h1>
      <p className="text-base font-normal">Generate and download detailed reports on your leads and widget performance for offline analysis.</p>
    </div>
    <div className="w-full mx-auto p-4 sm:p-8  ">
      {/* Configure Your Report Section */}
      <div className="mb-8 p-12 bg-white rounded-2xl">
        <h1 className="text-2xl font-semibold mb-6">Configure Your Report</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Business Logo */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Business Logo
            </label>
            <div className="relative">
              <select
                value={businessLogo}
                onChange={(e) => setBusinessLogo(e.target.value)}
                className="w-full px-4 py-3 border border-black/40 rounded-full bg-[#f5f5f5] appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Leads Report">Leads Report</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>
          </div>

          {/* Quick Select */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Quick Select
            </label>
            <div className="relative">
              <select
                value={quickSelect}
                onChange={(e) => setQuickSelect(e.target.value)}
                className="w-full px-4 py-3 border border-black/40 rounded-full bg-[#f5f5f5] appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Last 30 days">Last 30 days</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>
          </div>

          {/* Start Date */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Start Date
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowStartCalendar(!showStartCalendar);
                  setShowEndCalendar(false);
                }}
                className="w-full cursor-pointer px-4 py-3 border border-black/40 rounded-full bg-[#f5f5f5] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left"
              >
                {formatDate(startDate)}
              </button>

              <img
                src={calendarIcon}
                alt=""
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
              />

              <CustomCalendar
                date={startDate}
                onChange={setStartDate}
                onClose={() => setShowStartCalendar(false)}
                isVisible={showStartCalendar}
              />
            </div>
          </div>

          {/* End Date */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-900 mb-2">
              End Date
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowEndCalendar(!showEndCalendar);
                  setShowStartCalendar(false);
                }}
                className="w-full cursor-pointer px-4 py-3 border border-black/40 rounded-full bg-[#f5f5f5] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left"
              >
                {formatDate(endDate)}
              </button>
              <img
                src={calendarIcon}
                alt=""
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
              />

              <CustomCalendar
                date={endDate}
                onChange={setEndDate}
                onClose={() => setShowEndCalendar(false)}
                isVisible={showEndCalendar}
              />
            </div>
          </div>
        </div>

        {/* Checkbox */}
        <div className="mb-6">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={includeDetails}
              onChange={(e) => setIncludeDetails(e.target.checked)}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">
              Include all lead details (full style request, capture URL, etc.)
            </span>
          </label>
        </div>

        {/* Generate File Button */}
        <div className="flex justify-center items-center">
          <button className="rounded-full cursor-pointer flex items-center gap-2 justify-center px-8 py-3 bg-[#2c2c2c] text-white font-normal hover:bg-black/80 transition-colors">
            <img src={fileIcon} alt="" className="h-5 w-5" />
            Generate File
          </button>
        </div>
      </div>

      {/* Your Report is Ready Section */}
      <div className="text-center mb-8 p-6 sm:p-12 bg-white rounded-2xl">
        <h2 className="text-xl font-semibold mb-2">Your Report is Ready</h2>
        <p className="text-gray-600 mb-6 text-base">
          Click the button below to download your generated report in CSV
          format.
        </p>

        <div className="flex justify-center items-center">
          <button className="rounded-full cursor-pointer flex items-center gap-2 justify-center  px-8 py-3 bg-[#2c2c2c] text-white font-normal hover:bg-black/80 transition-colors ">
            <img src={downloadIcon} alt="" className="h-5 w-5" />
            <span className="hidden sm:inline">
              Download Leads Report (Last 30 Days).csv
            </span>
            <span className="sm:hidden">Download Report</span>
          </button>
        </div>
      </div>

      {/* Recent Exports Section */}
      <div className="mb-8 p-6 bg-white rounded-2xl">
        <h2 className="text-xl font-semibold m-6">Recent Exports</h2>

        {/* Table */}
        <div className="border-t border-gray-200 overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#2c2c2c] uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#2c2c2c] uppercase tracking-wider">
                  Wrap Style
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#2c2c2c] uppercase tracking-wider">
                  Style
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#2c2c2c] uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#2c2c2c] uppercase tracking-wider">
                  Date ↓
                </th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentExports.map((export_, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {index === expandedRow ? (
                        <ChevronUp className="w-4 h-4 text-gray-400 mr-2" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400 mr-2" />
                      )}
                      <span className="text-sm text-gray-900">
                        {export_.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {export_.wrapStyle}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {export_.style}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {export_.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {export_.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-gray-400 cursor-pointer hover:text-gray-600">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-2 sm:gap-0">
        {/* Prev Button */}
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 border border-gray-300 rounded-full text-sm font-medium text-gray-900 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Prev</span>
        </button>

        {/* Page Numbers */}
        <div className="flex space-x-2 my-2 sm:my-0">
          {[1, 2, 3, 4].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-full cursor-pointer text-sm font-medium ${
                currentPage === page
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={() => setCurrentPage(Math.min(4, currentPage + 1))}
          disabled={currentPage === 4}
          className="px-4 py-2 border border-gray-300 rounded-full text-sm font-medium text-gray-900 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
    </>
  );
}
