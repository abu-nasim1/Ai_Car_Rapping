import BillingOption from "@/components/Payment/BillingOption";
import PaymentMethodOption from "@/components/Payment/PaymentMethodOption";
import { PaymentValue } from "@/types/types";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Payment() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentValue>("credit");
  const [billing, setBilling] = useState<"monthly" | "annually">("monthly");
  const [addons, setAddons] = useState<string[]>([]);

  const toggleAddon = (id: string) =>
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );

  return (
    <div>
      {/* Header */}
      <div className="max-w-6xl mx-auto mt-20 px-4 lg:px-0">
        <Link to={"/"} className="flex items-center">
          <ArrowLeft className="w-5 h-5 font-semibold text-gray-800 mr-3" />
          <span className="gradient-text text-xl font-medium">
            wrapmyride.ai
          </span>
        </Link>
        <div className=" ml-8 mt-4">
          <h1 className="text-2xl font-normal text-black mb-4">
            Upgrade to wrapmyride.ai pro plan
          </h1>

          <div className="text-3xl font-bold text-black mb-1">
            $199 <span className="text-xl font-normal">/mo</span>
          </div>

          <div className="text-base text-gray-500">
            <span className="line-through">or $2388</span>{" "}
            <span className="text-black">$2149 yearly</span>
          </div>
        </div>
      </div>
      <div className="px-4 mt-6 mb-16">
        <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-2 mx-auto p-6 bg-[#F5F5F5] rounded-2xl shadow-lg  md:gap-8 space-y-8 md:space-y-0">
          {/* ---------- LEFT: Payment Info ---------- */}
          <section className="space-y-6">
            <div className="space-y-3">
              <p className="text-xl font-medium text-gray-900">
                Payment Method
              </p>
              <div className="flex gap-2 sm:gap-6 flex-wrap">
                <PaymentMethodOption
                  value="paypal"
                  label="Paypal"
                  selected={paymentMethod === "paypal"}
                  onChange={setPaymentMethod}
                />
                <PaymentMethodOption
                  value="stripe"
                  label="Stripe"
                  selected={paymentMethod === "stripe"}
                  onChange={setPaymentMethod}
                />
                <PaymentMethodOption
                  value="credit"
                  label="Credit Card"
                  selected={paymentMethod === "credit"}
                  onChange={setPaymentMethod}
                />
              </div>
            </div>

            <div>
              <label className="block text-base font-medium text-gray-900 mb-2">
                Contact Information
              </label>
              <input
                type="email"
                placeholder="john@gmail.com"
                className="w-full border placeholder:text-black/60 border-black/40 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-base font-medium text-gray-900 mb-2">
                Card Details
              </label>

              <div className="relative border border-black/40 rounded-3xl p-4 space-y-3 focus-within:ring-2 focus-within:ring-orange-500 transition">
                {/* Card number */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="1234 1234 1234 1234"
                    className="w-full bg-transparent text-sm placeholder:text-gray-900 pl-12 focus:outline-none"
                  />
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 flex gap-1 pr-4">
                    <div className="w-6 h-6 bg-red-500 rounded-full" />
                    <div className="w-6 h-6 -ml-4  bg-yellow-500/90 rounded-full" />
                  </div>
                </div>

                {/* MM/YY and CVC with separator and icons */}
                <div className="border-t border-black/40 pt-3 flex flex-col sm:flex-row sm:items-center">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    className="flex-1 placeholder:text-black/60 bg-transparent text-sm focus:outline-none"
                  />

                  <div className="h-5 border-l hidden sm:block border-black/40 mx-3" />
                  <div className="h-1 w-full border-t block sm:hidden border-black/40 my-3" />

                  <input
                    type="text"
                    placeholder="CVC"
                    className="flex-1 placeholder:text-black/60 bg-transparent text-sm focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-base font-medium text-gray-900 mb-2">
                Cardholder Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border placeholder:text-black/60 border-black/40 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-base font-medium text-gray-900 mb-2">
                Address
              </label>

              <div className="relative border border-black/40 rounded-3xl p-4 space-y-3 focus-within:ring-2 focus-within:ring-orange-500 transition">
                {/* Country Dropdown */}
                <select
                  className="w-full bg-transparent text-sm focus:outline-none"
                  defaultValue="USA"
                >
                  <option>USA</option>
                  <option>Other</option>
                </select>

                {/* Separator */}
                <div className="border-t border-black/40" />

                {/* Full Address */}
                <input
                  type="text"
                  placeholder="Street Address"
                  className="w-full placeholder:text-black/60 bg-transparent text-sm focus:outline-none"
                />

                {/* Separator */}
                <div className="border-t border-black/40" />

                {/* City & Postal Code side by side with vertical separator */}
                <div className="flex flex-col sm:flex-row items-center">
                  <input
                    type="text"
                    placeholder="City"
                    className=" w-full sm:w-1/2 placeholder:text-black/60 bg-transparent text-sm focus:outline-none"
                  />

                  {/* Vertical Separator */}
                  <div className="h-5 border-l hidden sm:block border-black/40 mx-3" />
                  <div className="h-1 w-full border-t block sm:hidden border-black/40 my-3" />

                  <input
                    type="text"
                    placeholder="Postal Code"
                    className=" w-full sm:w-1/2 placeholder:text-black/60 bg-transparent text-sm focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-500">
              By providing your card information, you authorize us to charge
              future payments to your card according to its terms. You can
              change or cancel your plan any time.
            </p>
          </section>

          {/* ---------- RIGHT: Billing + Addons ---------- */}
          <aside className="space-y-7">
            <div className="space-y-3">
              <p className="text-base font-medium text-gray-900">
                Billing Options
              </p>
              <div className="space-y-3">
                <BillingOption
                  value="monthly"
                  label="Monthly"
                  price="$149/month"
                  selected={billing === "monthly"}
                  onChange={setBilling}
                />
                <BillingOption
                  value="annually"
                  label="Annually"
                  price="$2870/year"
                  saveText="Save 20%"
                  selected={billing === "annually"}
                  onChange={setBilling}
                />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-base font-medium text-gray-900">Add Ons</p>
              <div className="space-y-3">
                {[
                  {
                    id: "onboard",
                    text: "Onboarding & install service",
                    price: "$99/one-time",
                  },
                  {
                    id: "support",
                    text: "Dedicated support rep",
                    price: "$99/mo",
                  },
                ].map(({ id, text, price }) => {
                  const selected = addons.includes(id);
                  return (
                    <label
                      key={id}
                      className="flex items-center justify-between w-full border border-black/40 rounded-full px-4 py-3 cursor-pointer hover:bg-gray-50"
                    >
                      <span className="flex items-center gap-3">
                        {/* Custom circular check */}
                        <span
                          className={`relative flex items-center justify-center w-5 h-5 rounded-full border-2 ${
                            selected ? "border-orange-500" : "border-black/40"
                          }`}
                        >
                          {selected && (
                            <svg
                              className="w-3.5 h-3.5 text-orange-500"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path d="M8.143 13.429l-3.3-3.3a1.143 1.143 0 0 0-1.616 1.616l4.108 4.108a1.143 1.143 0 0 0 1.616 0l8.2-8.2a1.143 1.143 0 0 0-1.616-1.616l-7.392 7.392z" />
                            </svg>
                          )}
                        </span>
                        <span className="text-sm">{text}</span>
                      </span>

                      <span className="text-sm text-gray-600">{price}</span>

                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleAddon(id)}
                        className="hidden"
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-black/40">
              <div className=" flex justify-between text-sm text-gray-600 mb-3">
                <span>You are Upgrading to Pro</span>
                <span className="font-semibold text-orange-500">
                  $149/month
                </span>
              </div>
              <button className="w-full cursor-pointer py-3 bg-gray-900 text-white rounded-full font-semibold text-sm hover:bg-gray-800 transition-colors">
                UPGRADE TO PRO
              </button>
              <p className="text-left text-xs text-gray-500 mt-3">
                By continuing, you agree to our{" "}
                <a href="#" className="underline text-gray-700">
                  Terms and Conditions
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
