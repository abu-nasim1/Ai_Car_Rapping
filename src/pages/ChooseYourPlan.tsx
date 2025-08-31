import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

export default function ChooseYourPlan() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 bg-white">
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="checkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6A3D" />
            <stop offset="33%" stopColor="#C94FCB" />
            <stop offset="66%" stopColor="#3F51B5" />
            <stop offset="100%" stopColor="#00BCD4" />
          </linearGradient>
        </defs>
      </svg>
      ;
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-black mb-6">Choose Your Plan</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Choose the plan that fits your goals, whether you're an individual or
          a business looking to generate leads.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Starter Plan */}
        <div className="bg-gray-100 rounded-3xl p-8 flex flex-col">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-black mb-3">Starter</h3>
            <p className="text-gray-600 text-base">
              Get started for free with 5 monthly previews.
            </p>
          </div>

          <div className="mb-8">
            <div className="flex items-baseline mb-2">
              <span className="text-6xl font-bold text-black">$0</span>
              <span className="text-xl text-black">/mo</span>
            </div>
            {/* Invisible placeholder to maintain height */}
            <p className="text-sm text-[#2C2C2C] opacity-0">
              or <span className="line-through">$2388</span> $2149 yearly
            </p>
          </div>

          <Link
            to={"/payment"}
            className="w-full cursor-pointer py-2 px-6 rounded-full bg-white border border-gray-300 text-black font-medium mb-8 hover:bg-gray-50"
          >
            Try Starter Free
          </Link>

          <div className="space-y-4 flex-grow">
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700">5 Previews Per Month</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Branded Lead Capture</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700">
                Embed on Your Site or Linktree
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Lead Email Notifications</span>
            </div>
          </div>
        </div>

        {/* Pro Plan with 4-color gradient border using conic-gradient */}
        <div className="gradient-border flex flex-col rounded-3xl">
          <div className="bg-white rounded-3xl p-8 flex flex-col flex-grow">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-3 gradient-text">Pro</h3>

              <p className="text-gray-600 text-base">
                Grow with unlimited previews and analytics.
              </p>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline mb-2">
                <span className="text-6xl font-bold text-black">$199</span>
                <span className="text-xl text-black">/mo</span>
              </div>
              <p className="text-sm text-[#2C2C2C]">
                or <span className="line-through">$2388</span> $2149 yearly
              </p>
            </div>

            <Link
              to={"/payment"}
              className="w-full z-10 cursor-pointer py-2 px-6 rounded-full bg-[#2C2C2C] text-white font-medium mb-8 hover:bg-gray-700 flex items-center justify-center gap-2"
            >
              Upgrade to Pro
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="space-y-4 flex-grow">
              <div className="flex items-start gap-3">
                <Check className="check-gradient" />
                <span className="text-gray-700 font-medium">
                  Everything in Starter, plus:
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="check-gradient" />
                <span className="text-gray-700">Unlimited Wrap Previews</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="check-gradient" />
                <span className="text-gray-700">Full Analytics & Tracking</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="check-gradient" />
                <span className="text-gray-700">CRM & Marketing Export</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="check-gradient" />
                <span className="text-gray-700">Priority Email Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* White Label Plan */}
        <div className="bg-gray-100 rounded-3xl p-8 flex flex-col">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-black mb-3">White Label</h3>
            <p className="text-gray-600 text-base">
              Put your brand first with no WrapMyRide.ai logos.
            </p>
          </div>

          <div className="mb-8">
            <div className="flex items-baseline mb-2">
              <span className="text-6xl font-bold text-black">$299</span>
              <span className="text-xl text-black">/mo</span>
            </div>
            <p className="text-sm text-[#2C2C2C]">
              or <span className="line-through">$3588</span> $3229 yearly
            </p>
          </div>

          <Link
            to={"/payment"}
            className="w-full cursor-pointer py-2 px-6 rounded-full bg-white border border-gray-300 text-black font-medium mb-8 hover:bg-gray-50"
          >
            Get White Label
          </Link>

          <div className="space-y-4 flex-grow">
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Everything in Pro, plus:</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700">
                Remove All WrapMyRide.ai Branding
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700">
                Auto-Email Previews to Customers
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Custom Domain Option</span>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Priority Setup Support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
