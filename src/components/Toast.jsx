// src/components/Toast.jsx
import React, { useEffect } from "react";

export default function Toast({ show, message, type = "info", onClose }) {
  useEffect(() => {
    if (show) {
      const t = setTimeout(() => onClose(), 3500);
      return () => clearTimeout(t);
    }
  }, [show, onClose]);

  if (!show) return null;

  const bg = type === "error" ? "bg-red-500" : type === "success" ? "bg-green-500" : "bg-blue-500";

  return (
    <div className={`fixed bottom-6 right-6 px-4 py-2 rounded text-white shadow ${bg}`}>
      {message}
    </div>
  );
}
