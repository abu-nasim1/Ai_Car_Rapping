import { ArrowLeft, Check, FileImageIcon, Upload } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Settings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [inAppNotifications, setInAppNotifications] = useState(false);
  const [hubspotConnected, setHubspotConnected] = useState(true);
  const [webhookConnected, setWebhookConnected] = useState(false);

  const [zapierConnected, setZapierConnected] = useState(false);

  return (
    <>
      <div className="bg-white border-b border-gray-200">
        <div className="flex items-center px-4 py-3">
          <Link
            to={"/"}
            className="flex items-center justify-center w-10 h-10  transition-colors duration-200 mr-2"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-gray-900" />
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Settings</h1>
        </div>
      </div>
      <div className="w-full bg-gray-100">
        <div className="max-w-2xl mr-auto p-6">
          {/* Account Section */}
          <div className="mb-8 p-6 bg-white rounded-2xl">
            <h2 className="text-2xl font-semibold mb-6">Account</h2>

            {/* Logo */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Logo</label>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <FileImageIcon className="w-5 h-5 text-gray-400" />
                </div>
                <button className="px-4 py-2 border cursor-pointer border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload Logo
                </button>
              </div>
            </div>

            {/* Name */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                defaultValue="Auto Dealer"
                className="w-full px-4 py-3 border border-gray-300 rounded-full bg-gray-50 text-gray-700"
              />
            </div>

            {/* Email */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                defaultValue="dealer@gmail.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-full bg-gray-50 text-gray-700"
              />
            </div>

            {/* Change Password */}
            <div className="mb-6">
              <a
                href="#"
                className="text-sm text-black underline hover:no-underline"
              >
                Change Password
              </a>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button className="px-6 py-2.5 cursor-pointer bg-[#2c2c2c] text-white rounded-full text-sm font-medium hover:bg-black/80">
                SAVE
              </button>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="mb-8 p-6 bg-white rounded-2xl">
            <h2 className="text-2xl font-semibold mb-6">Notifications</h2>

            {/* Email Notifications */}
            <div className="mb-4">
              <label
                className={`flex items-center justify-between px-4 py-3 cursor-pointer rounded-full border-2 ${
                  emailNotifications
                    ? "border-transparent bg-gradient-to-r from-pink-100 to-cyan-100"
                    : "border-black/40"
                }`}
                style={
                  emailNotifications
                    ? {
                        backgroundImage:
                          "linear-gradient(#fff, #fff), conic-gradient(#FF6A3D, #C94FCB, #3F51B5, #00BCD4, #FF6A3D)",
                        backgroundOrigin: "border-box",
                        backgroundClip: "padding-box, border-box",
                      }
                    : {}
                }
                onClick={() => setEmailNotifications(!emailNotifications)}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      emailNotifications
                        ? "border-orange-500"
                        : "border-black/40"
                    }`}
                  >
                    {emailNotifications && (
                      <Check className="w-3.5 h-3.5 text-orange-500" />
                    )}
                  </span>
                  <span className="text-sm sm:text-base font-medium">
                    Email Notifications for New Leads
                  </span>
                </span>
              </label>
            </div>

            {/* In-App Notifications */}
            <div className="mb-6">
              <label
                className={`flex items-center justify-between px-4 py-3 cursor-pointer rounded-full border-2 ${
                  inAppNotifications
                    ? "border-transparent bg-gradient-to-r from-pink-100 to-cyan-100"
                    : "border-black/40"
                }`}
                style={
                  inAppNotifications
                    ? {
                        backgroundImage:
                          "linear-gradient(#fff, #fff), conic-gradient(#FF6A3D, #C94FCB, #3F51B5, #00BCD4, #FF6A3D)",
                        backgroundOrigin: "border-box",
                        backgroundClip: "padding-box, border-box",
                      }
                    : {}
                }
                onClick={() => setInAppNotifications(!inAppNotifications)}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      inAppNotifications
                        ? " border-orange-500"
                        : "border-black/40"
                    }`}
                  >
                    {inAppNotifications && (
                      <Check className="w-4 h-4 font-bold text-orange-500" />
                    )}
                  </span>
                  <span className="text-sm sm:text-base font-medium">
                    In-App Notifications for Updates
                  </span>
                </span>
              </label>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button className="px-6 py-2.5 cursor-pointer bg-[#2c2c2c] text-white rounded-full text-sm font-medium hover:bg-black/80">
                SAVE
              </button>
            </div>
          </div>

          {/* Integrations Section */}
          <div className="mb-8 p-6 bg-white rounded-2xl">
            <h2 className="text-2xl font-semibold mb-6">Integrations</h2>

            {/* HubSpot */}
            <div className="mb-4">
              <button
                className={`flex items-center cursor-pointer justify-between px-4 py-3 rounded-full text-sm font-medium border-2 w-fit transition-colors ${
                  hubspotConnected
                    ? "border-gray-300 text-gray-700 hover:bg-gray-50"
                    : "border-gray-300 text-blue-600 hover:bg-blue-50"
                }`}
                onClick={() => setHubspotConnected(!hubspotConnected)}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      hubspotConnected ? "border-orange-500" : "border-gray-400"
                    }`}
                  >
                    {hubspotConnected && (
                      <Check className="w-3.5 h-3.5 text-orange-500" />
                    )}
                  </span>
                  Connect HubSpot
                </span>
              </button>
            </div>

            {/* Zapier */}
            <div className="mb-4">
              <button
                className={`flex items-center cursor-pointer justify-between px-4 py-3 rounded-full text-sm font-medium border-2 w-fit transition-colors ${
                  zapierConnected
                    ? "border-gray-300 text-gray-700 hover:bg-gray-50"
                    : "border-gray-300 text-blue-600 hover:bg-blue-50"
                }`}
                onClick={() => setZapierConnected(!zapierConnected)}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      zapierConnected ? "border-orange-500" : "border-gray-400"
                    }`}
                  >
                    {zapierConnected && (
                      <Check className="w-3.5 h-3.5 text-orange-500" />
                    )}
                  </span>
                  Connect Zapier
                </span>
              </button>
            </div>

            {/* Webhook */}
            <div className="mb-6">
              <button
                className={`flex items-center cursor-pointer justify-between px-4 py-3 rounded-full text-sm font-medium border-2 w-fit transition-colors ${
                  webhookConnected
                    ? "border-gray-300 text-gray-700 hover:bg-gray-50"
                    : "border-gray-300 text-blue-600 hover:bg-blue-50"
                }`}
                onClick={() => setWebhookConnected(!webhookConnected)}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      webhookConnected ? "border-orange-500" : "border-gray-400"
                    }`}
                  >
                    {webhookConnected && (
                      <Check className="w-3.5 h-3.5 text-orange-500" />
                    )}
                  </span>
                  Configure Webhook
                </span>
              </button>
            </div>
          </div>

          {/* Your Plan Section */}
          <div className="mb-6 p-6 bg-white rounded-2xl">
            <h2 className="text-2xl font-semibold mb-6">Your Plan</h2>

            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium">Current Plan</span>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">
                    Renew in 28/05/2025
                  </span>
                  <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full">
                    Pro
                  </span>
                </div>
                <a href="#" className="text-orange-500 text-sm underline">
                  Manage Plans
                </a>
              </div>
            </div>

            <div className="flex gap-4 text-sm">
              <a href="#" className="text-red-500 hover:underline">
                Cancel Plan
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
