import { useState, useEffect, useRef } from "react";
import { PiUserListFill } from "react-icons/pi";
import { Link } from "react-router-dom";

export default function HomeNavigation() {
  const [showOptions, setShowOptions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  //   TODO: Show username if user is authenticated

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) //close if clicked element is not inside the dropdownRef element
      ) {
        setShowOptions(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowOptions(false);
      }
    };

    if (showOptions) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showOptions]);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={showOptions}
        onClick={() => setShowOptions((prev) => !prev)}
        className="p-2 rounded-full text-gray-700 hover:text-purple-600 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer"
      >
        <PiUserListFill className="text-2xl" />
      </button>

      {/* Dropdown Menu */}
      <div
        inert={!showOptions ? true : undefined}
        className={`absolute -right-40 top-full mt-2 w-48 bg-white border border-gray-100 shadow-xl rounded-xl p-1.5 flex flex-col gap-1 z-50 origin-top-right transition-all duration-200 ease-out ${
          showOptions
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
        }`}
      >
        <Link
          to="auth/login"
          onClick={() => setShowOptions(false)}
          className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 hover:bg-purple-100 rounded-lg transition-colors text-center"
        >
          Login
        </Link>
        <Link
          to="auth/register"
          onClick={() => setShowOptions(false)}
          className="px-3 py-2 text-sm font-medium text-white bg-purple-500 hover:bg-purple-600 rounded-lg transition-colors text-center shadow-sm"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}
