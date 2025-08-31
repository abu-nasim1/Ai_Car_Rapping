import Container from "../../components/reusable/container/Container";
import FaqSection from "./FaqSection";
import GenerateSection from "./GenerateSection";
import UploadSection from "./UploadSection";
import heroImage from "../../assets/howitworks/Partner Dashboard.png"
import PromotionalSection from "./PromotionalSection";
import ReusableText from "@/utils/ReusableText";
export default function HowItWorks() {
  return (
    <Container>
      <div className="space-y-12  lg:space-y-[150px] ">
       <div>
        <ReusableText  title="From Photo to Qualified Lead in Seconds." desc="Our AI visualizer is fast, simple, and works on any device. No app
            downloads required. Just results for your shop." />
         {/* <div className=" lg:max-w-3xl lg:pl-20 mb-12 lg:mb-16 ">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#2C2C2C] md:leading-[60px] lg:leading-[65px] mb-5 md:mb-6">
            From Photo to Qualified Lead in Seconds.
          </h1>
          <p className="text-lg text-[#000000B2] max-w-[700px] ">
            Our AI visualizer is fast, simple, and works on any device. No app
            downloads required. Just results for your shop.
          </p>
        </div> */}
          <div className="">
            <img src={heroImage} alt="Hero Image" />
          </div>
       </div>
        <UploadSection />


        {/* Car Generate Section */}
        <GenerateSection />

        {/* Faq */}
        <FaqSection />

        {/* Promotional Section */}
        <PromotionalSection />
      </div>
    </Container>
  );
}
