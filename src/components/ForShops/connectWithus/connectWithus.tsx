import hubsport from "../../../assets/forshops/hubsport.png";
import mailchimp from "../../../assets/forshops/intuit.png";
import zapier from "../../../assets/forshops/zapier.png";
import slack from "../../../assets/forshops/stack.png";
import googleSheets from "../../../assets/forshops/googlesheet.png";

const integrations = [
  { name: "HubSpot", logo: hubsport },
  { name: "Mailchimp", logo: mailchimp },
  { name: "Zapier", logo: zapier },
  { name: "Slack", logo: slack },
  { name: "Google Sheets", logo: googleSheets },
];

const ConnectWithUs = () => {
  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main container: stack on small, side-by-side on lg */}
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start gap-10 lg:gap-16">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
              Connects With the Tools <br className="hidden sm:block" /> You Already Use.
            </h2>
            <p className="mt-4 text-gray-600">
              Slide wrapmyride.ai directly into your current workflow. No need to change how you work.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <button className="px-6 py-2 border rounded-full text-gray-800 border-gray-300 hover:bg-gray-100 transition">
                Sign Up
              </button>
              <button className="px-6 py-2 rounded-full bg-gray-900 text-white flex items-center justify-center gap-2 hover:bg-gray-700 transition">
                Try Free
                <span className="text-lg">↗</span>
              </button>
            </div>
          </div>

          {/* Right Content - Integration Grid */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4">
              {integrations.map((tool) => (
                <div
                  key={tool.name}
                  className="bg-white rounded-lg shadow-sm flex items-center justify-center p-4 hover:shadow-md transition-shadow"
                >
                  <img
                    src={tool.logo}
                    alt={tool.name}
                    className="h-8 sm:h-10 md:h-12 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ConnectWithUs;
