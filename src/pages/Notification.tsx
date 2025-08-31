import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function Notification() {
  const notifications = [
    {
      id: 1,
      title: "New Lead: John Doe",
      description: "You've received a new lead from your visualizer widget!",
      time: "1 hour ago",
      type: "lead",
    },
    {
      id: 2,
      title: "Widget Performance Soaring!",
      description:
        "Your visualizer widget generated 15 new leads in the last 24 hours! Keep up the great work.",
      time: "1 hour ago",
      type: "performance",
    },
    {
      id: 3,
      title: "Your WrapMyRide.ai Daily Digest",
      description: "Here's a quick overview of your widget activity today",
      time: "15 days ago",
      type: "digest",
    },
    {
      id: 4,
      title: "New Feature: Advanced Analytics Now Live!",
      description: "We've just rolled out advanced analytics in your dashboard",
      time: "15 days ago",
      type: "feature",
    },
  ];

  const getTextColor = (type: string) => {
    switch (type) {
      case "lead":
        return "text-blue-500";
      case "performance":
        return "text-green-500";
      case "digest":
        return "text-blue-500";
      case "feature":
        return "text-blue-500";
      default:
        return "text-gray-700";
    }
  };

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
          <h1 className="text-lg font-semibold text-gray-900">Notifications</h1>
        </div>
      </div>
      <div className="w-full mx-auto bg-white">
        {notifications.map((notification, index) => (
          <div
            key={notification.id}
            className={`py-4 px-6 ${
              index !== notifications.length - 1
                ? "border-b border-gray-200"
                : ""
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3
                  className={`font-medium text-sm ${getTextColor(
                    notification.type
                  )}`}
                >
                  {notification.title}
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  {notification.description}
                </p>
              </div>
              <span className="text-gray-400 text-xs ml-4 whitespace-nowrap">
                {notification.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
