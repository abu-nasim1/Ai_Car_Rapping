import ResuableButton from "@/utils/ResuableButton";
import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "Do I need technical skills to use WeightTracker?",
    answer:
      "Nope, this design has been built so that anyone with a simple email client can use it. All the features have been built.",
  },
  {
    id: 2,
    question: "Can I customize the app with my brand?",
    answer:
      "Yes, you can fully customize the app with your brand colors, logo, and content. We offer comprehensive customization options.",
  },
  {
    id: 3,
    question: "Where does the food information go?",
    answer:
      "All food information is stored securely in our database and can be accessed through your dashboard or exported as needed.",
  },
  {
    id: 4,
    question: "Can I use my own web domain?",
    answer:
      "You can use your own custom domain to maintain your brand identity and provide a seamless user experience.",
  },
  {
    id: 5,
    question: "What if I don't have a website?",
    answer:
      "No problem! We can help you set up everything you need to get started, including hosting and domain setup if required.",
  },
];
export default function FaqSection() {
  const [isOpen, setIsOpen] = useState<number | null>(1);
  const toggle = (idx: number | null) => {
    setIsOpen((prevIdx) => (prevIdx === idx ? null : idx));
  };

  return (
    <div className="space-y-12 lg:space-y-20 lg:pl-20">
     <div className="space-y-8 lg:space-y-12">
       {/* FAQ Header */}
      <div className=" max-w-3xl   ">
        <h1 className="text-3xl sm:text-4xl md:text-5xl  font-semibold text-[#2C2C2C] leading-[72px]  mb-2 md:mb-4">
          FAQs
        </h1>
        <p className="text-lg text-[#000000B2] lg:pr-16">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          varius enim in eros elementum tristique.
        </p>
      </div>

      {/* FAQ Items */}
      <div className="w-full rounded-lg">
        {faqs.map((PerAccordion, idx) => (
          <div
            key={idx}
            className="my-2 rounded-lg border border-gray-300 bg-white p-2.5  "
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full text-black cursor-pointer px-3 md:px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <span className="text-lg font-medium text-gray-900 pr-4">
                {PerAccordion.question}
              </span>
              <span className="rounded-full">
                <svg
                  className="ml-8 size-3 shrink-0 fill-black"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    y="5"
                    width="12"
                    height="2"
                    rx="1"
                    className={`origin-center text-black transform transition duration-200 ease-out ${
                      isOpen === idx && "!-rotate-140"
                    }`}
                  />
                  <rect
                    y="5"
                    width="12"
                    height="2"
                    rx="1"
                    className={`origin-center text-black rotate-90 transform transition duration-200 ease-out ${
                      isOpen === idx && "!rotate-140"
                    }`}
                  />
                </svg>
              </span>
            </button>
            <div
              className={`grid px-3 md:px-6  lg:max-w-1/2 overflow-hidden text-[#2C2C2C] transition-all duration-300 ease-in-out ${
                isOpen === idx
                  ? "grid-rows-[1fr] pb-1 pt-3 opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div
                className="overflow-hidden pr-4 
                        "
              >
                {PerAccordion.answer}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Still have questions section */}
      <div className="">
        <h3 className="text-2xl md:text-[32px] font-semibold text-gray-900 mb-4">
          Still have questions?
        </h3>
        <p className="text-[#2C2C2C] text-lg mb-5 lg:mb-6">
          Can't find the answer you're looking for? Please chat to our friendly
          team.
        </p>
        <ResuableButton text="Contact Us" />
      </div>
     </div>

    
    </div>
  );
}
