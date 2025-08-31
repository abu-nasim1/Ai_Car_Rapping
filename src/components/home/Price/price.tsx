
import { MdArrowOutward, MdCheck } from "react-icons/md";
const plans = [
  {
    name: "Starter",
    description: "Get started for free with 5 monthly previews.",
    price: "$0",
    period: "/mo",
    yearly: null,
    button: "Try Starter Free",
    features: [
      "5 Previews Per Month",
      "Branded Lead Capture",
      "Embed on Your Site or Linktree",
      "Lead Email Notifications",
     
    ],
    highlight: false,
  },
  {
    name: "Pro",
    description: "Grow with unlimited previews and analytics.",
    price: "$199",
    period: "/mo",
    yearly: {
      original: "$2388",
      discounted: "$2149",
    },
    button: "Upgrade to Pro",
    features: [
      "Everything in Starter, plus:",
      "Unlimited Wrap Previews",
      "Full Analytics & Tracking",
      "CRM & Marketing Export",
      "Priority Email Support",
    ],
    highlight: true,
  },
  {
    name: "White Label",
    description: "Put your brand first with no WrapMyRide.ai logos.",
    price: "$299",
    period: "/mo",
    yearly: {
      original: "$3588",
      discounted: "$3229",
    },
    button: "Get White Label",
    features: [
      "Everything in Pro, plus:",
      "Remove All WrapMyRide.ai Branding",
      "Auto-Email Previews to Customers",
      "Custom Domain Option",
      "Priority Setup Support",
    ],
    highlight: false,
  },
];

export default function PricingSection() {
  return (
   <div
        className="py-6 md:py-10 px-4 bg-white"
      >
        <div>
                 <div className="mb-6 md:mb-12 lg:mb-16 ">
                   <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-[#2C2C2C] md:leading-[60px] lg:leading-[65px] mb-4">
                     Simple Plans for Every Shop
                   </h1>
                 </div>
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                   {plans.map((plan) => (
                     <div className={`${plan.name === 'Pro' && 'bg-gradient-to-r from-[#FF6A3D] via-[#C94FCB] to-[#00BCD4] p-px rounded-3xl' }`}>
                       <div
                       key={plan.name}
                       className={`rounded-3xl border   ${
                         plan.highlight
                           ? "border-transparent bg-white shadow-lg relative"
                           : "border-gray-200 bg-[#F5F5F5] min-h-[500px]"
                       } p-8 flex flex-col `}
                       
                     >
                       <div>
                         <h3 className={`text-
                          2xl inline-block font-medium mb-1 ${plan.name === 'Pro' && "bg-gradient-to-r from-[#FF6A3D] pb-4 via-[#C94FCB]  to-[#00BCD4] bg-clip-text text-transparent"}`}>{plan.name}</h3>
                         <p className="text-[#000000B2] ">
                           {plan.description}
                         </p>
                         <div className="border-b border-gray-200 my-6"></div>
                         <div className="text-3xl md:text-5xl font-bold text-[#2C2C2C] mb-2">
                           {plan.price}
                           <span className="text-lg font-medium">{plan.period}</span>
                         </div>
                         {plan.yearly ? (
                           <div className="text-sm text-gray-500 mb-4">
                             or{" "}
                             <span className="line-through">
                               {plan.yearly.original}
                             </span>{" "}
                             {plan.yearly.discounted} yearly
                           </div>
                         ) : (
                           <p className="mt-12"></p>
                         )}
                         <button
                           className={`w-full rounded-full border ${
                             plan.highlight
                               ? "bg-black text-white"
                               : "border-gray-300 text-gray-900 hover:bg-gray-100"
                           } py-2 font-medium flex justify-center items-center gap-1 mt-2`}
                         >
                           {plan.button}
                           {plan.highlight && <MdArrowOutward className="w-4 h-4 ml-2 cursor-pointer transform transition-transform duration-300 group-hover:translate-x-1 hover:bg-sky-600" />}
                         </button>
                       </div>
                       <ul className={`mt-12 space-y-2 ${plan.name === 'Starter' && 'mb-8'}`}>
                         {plan.features.map((feature, idx) => (
                           <li
                             key={idx}
                             className={`flex items-center text-[#000000B2] gap-2 text-sm ${
                               plan.name !== "Starter" && idx === 0 && "font-medium"
                             }`}
                           >
                             {plan.name !== "Pro" ? (
                               <MdCheck size={24} className="" />
                             ) : (
                               <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 width="25"
                                 height="25"
                                 viewBox="0 0 25 25"
                                 fill="none"
                               >
                                 <path
                                   d="M21.0145 8.34314L10.4145 18.9431C10.3206 19.0378 10.1928 19.091 10.0595 19.091C9.92621 19.091 9.79841 19.0378 9.70453 18.9431L4.31453 13.5531C4.21987 13.4593 4.16663 13.3315 4.16663 13.1981C4.16663 13.0648 4.21987 12.937 4.31453 12.8431L5.01453 12.1431C5.10841 12.0485 5.23621 11.9952 5.36953 11.9952C5.50285 11.9952 5.63065 12.0485 5.72453 12.1431L10.0545 16.4731L19.6045 6.92314C19.8023 6.73135 20.1167 6.73135 20.3145 6.92314L21.0145 7.63314C21.1092 7.72702 21.1624 7.85482 21.1624 7.98814C21.1624 8.12146 21.1092 8.24925 21.0145 8.34314Z"
                                   fill="#2C2C2C"
                                 />
                                 <path
                                   d="M21.0145 8.34314L10.4145 18.9431C10.3206 19.0378 10.1928 19.091 10.0595 19.091C9.92621 19.091 9.79841 19.0378 9.70453 18.9431L4.31453 13.5531C4.21987 13.4593 4.16663 13.3315 4.16663 13.1981C4.16663 13.0648 4.21987 12.937 4.31453 12.8431L5.01453 12.1431C5.10841 12.0485 5.23621 11.9952 5.36953 11.9952C5.50285 11.9952 5.63065 12.0485 5.72453 12.1431L10.0545 16.4731L19.6045 6.92314C19.8023 6.73135 20.1167 6.73135 20.3145 6.92314L21.0145 7.63314C21.1092 7.72702 21.1624 7.85482 21.1624 7.98814C21.1624 8.12146 21.1092 8.24925 21.0145 8.34314Z"
                                   fill="url(#paint0_linear_345_4803)"
                                 />
                                 <defs>
                                   <linearGradient
                                     id="paint0_linear_345_4803"
                                     x1="4"
                                     y1="8.39063"
                                     x2="21"
                                     y2="8.39062"
                                     gradientUnits="userSpaceOnUse"
                                   >
                                     <stop offset="0.149038" stop-color="#FF6A3D" />
                                     <stop offset="0.427885" stop-color="#C94FCB" />
                                     <stop offset="0.682692" stop-color="#3F51B5" />
                                     <stop offset="0.983451" stop-color="#00BCD4" />
                                   </linearGradient>
                                 </defs>
                               </svg>
                             )}{" "}
                             {feature}
                           </li>
                         ))}
                       </ul>
                     </div>
                     </div>
                  
                   ))}
                 </div>
               </div>

       
      </div>
  )
}
