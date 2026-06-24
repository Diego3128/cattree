import { useEffect, useState, type ReactNode } from "react";

export default function FormErrorLabel({ children }: { children: ReactNode }) {
  const [showPopup, setShowPopUp] = useState(false);

  useEffect(() => {
    const tId = setTimeout(() => {
      setShowPopUp(true);
    }, 300);

    return () => {
      clearTimeout(tId);
    };
  }, []);

  return (
    <p
      className={`bg-purple-300 text-purple-600 font-medium text-sm w-fit p-1 rounded-lg transition-opacity duration-300 ${showPopup ? "opacity-100" : "opacity-0"}`}
    >
      {children}
    </p>
  );
}
