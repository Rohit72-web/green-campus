import React from "react";
import { useNotification } from "../context/NotificationContext";

const NotificationBanner: React.FC = () => {
  const { notification, hideNotification } = useNotification();
  if (!notification) return null;
  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-4 rounded shadow-lg z-50 min-w-[320px] max-w-xl w-fit flex flex-col relative">
      <button
        onClick={hideNotification}
        className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center text-white text-2xl font-bold rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label="Close notification"
      >
        &times;
      </button>
      <span className="flex items-center break-words whitespace-pre-line pr-10">
        {notification}
      </span>
    </div>
  );
};

export default NotificationBanner;
