import { useState } from "react";

export default function Onboarding() {
  const [selectedType, setSelectedType] = useState("Mobile Installer");
  const [companyName, setCompanyName] = useState("");
  const [website, setWebsite] = useState("");
  const [selectedTeamSize, setSelectedTeamSize] = useState("2-10");

  const companyTypes = [
    "Mobile Installer",
    "Local Brick-and-Mortar",
    "Franchise / Multi-Location",
    "Other",
  ];

  const teamSizes = ["Just me", "2-10", "11-50", "51-100", "101-500", "501+"];

  const handleNext = () => {
    console.log("Form data:", {
      type: selectedType,
      companyName,
      website: "http://" + website,
      teamSize: selectedTeamSize,
    });
    alert("Next clicked - proceed to next step");
  };

  const handleSkip = () => {
    console.log("Form skipped");
    alert("Skip clicked - proceed without saving");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Tell Us About Your Company
          </h1>
          <p className="text-gray-600 text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            <br />
            Suspendisse varius enim in eros.
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <label className="block text-gray-800 font-medium mb-4">
              Select what you are
            </label>
            <div className="space-y-3 max-w-md w-full">
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => setSelectedType(companyTypes[0])}
                  className={`whitespace-nowrap cursor-pointer px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                    selectedType === companyTypes[0]
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {companyTypes[0]}
                </button>
                <button
                  onClick={() => setSelectedType(companyTypes[1])}
                  className={`whitespace-nowrap cursor-pointer px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                    selectedType === companyTypes[1]
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {companyTypes[1]}
                </button>
              </div>

              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => setSelectedType(companyTypes[2])}
                  className={`whitespace-nowrap cursor-pointer px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                    selectedType === companyTypes[2]
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {companyTypes[2]}
                </button>
                <button
                  onClick={() => setSelectedType(companyTypes[3])}
                  className={`whitespace-nowrap cursor-pointer px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                    selectedType === companyTypes[3]
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {companyTypes[3]}
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-gray-800 font-medium mb-4">
              Name of your Company
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 bg-gray-50 focus:bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-gray-800 font-medium mb-4">
              Website link
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-4 py-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-full text-[#2C2C2C] font-medium">
                http://
              </span>
              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="www.wrapmyride.ai"
                className="flex-1 px-4 py-3 border placeholder-[#2C2C2C] border-gray-300 bg-gray-50 focus:bg-white rounded-r-full focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-800 font-medium mb-4">
              How many people are you working with?
            </label>
            <div className="flex flex-wrap gap-3">
              {teamSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedTeamSize(size)}
                  className={`px-6 py-3 rounded-full cursor-pointer font-medium transition-all duration-200 ${
                    selectedTeamSize === size
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-8">
            <button
              onClick={handleSkip}
              className="px-8 py-4 bg-white cursor-pointer text-gray-700 border border-gray-300 rounded-full font-medium hover:bg-gray-50 transition-all duration-200"
            >
              SKIP
            </button>
            <button
              onClick={handleNext}
              className="px-8 py-4 bg-gray-900 text-white cursor-pointer rounded-full font-medium hover:bg-gray-800 transition-all duration-200"
            >
              NEXT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
