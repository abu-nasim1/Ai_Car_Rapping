import phoneImg from "../../../assets/Bannerai/Frame 52.png";

import frameicon1 from "../../../assets/icon/Frame (3).png";
import frameicon2 from "../../../assets/icon/Frame (2).png";
import frameicon3 from "../../../assets/icon/Frame.png";
import frameicon4 from "../../../assets/icon/Frame (1).png";

import ReusableText from "@/utils/ReusableText";

const features = [
  {
    title: "Instant Previews",
    description: "Visualize wraps in seconds from any customer photo.",
    icon: frameicon1,
  },
  {
    title: "Automatic Lead Capture",
    description: "Get contact info sent straight to your inbox or CRM.",
    icon: frameicon2,
  },
  {
    title: "Full Customization",
    description: "Keep your shop’s logo and branding front and center.",
    icon: frameicon3,
  },
  {
    title: "Simple Integration",
    description: "Add it to your website or Linktree. No coding required.",
    icon: frameicon4,
  },
];

const BusinessSection = () => {
  return (
    <div className="py-16">
      {/* Reusable Heading */}
      <ReusableText
        title="Stop Losing Customers"
        desc="Customers hesitate when they can't picture the final wrap. WrapMyRide.ai solves that. It turns any photo of a customer's car into an instant wrap preview, right on your website."
      />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4 bg-[#f7f7f7] rounded-lg p-6 items-center">
        {/* Left Content */}
        <div className="space-y-4">
          {/* Highlight Text */}
          <div className="text-xl md:text-3xl font-semibold space-x-6">
            <span className="text-[#FF6A3D]">They see it.</span>
            <span className="text-[#FD71FF]">They book it.</span>
            <span className="text-[#5D76FF]">They love it.</span>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 ">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-[#FFFFFF] rounded-lg p-6 shadow hover:shadow-md transition h-[199px] w-full max-w-[363px]"
              >
                <img src={item.icon} alt={item.title} className="w-8 h-8 mb-2" />
                <div className="text-lg font-medium md:text-2xl text-[#2C2C2C]">{item.title}</div>
                <p className="text-sm text-[#000000B2]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end">
          <img
            src={phoneImg}
            alt="Wrap visualizer preview"
            className="max-h-[350px] max-w-[343px] md:max-w-sm md:max-h-[450px] object-contain rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default BusinessSection;
