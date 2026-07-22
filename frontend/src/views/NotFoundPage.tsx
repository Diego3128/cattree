import { HiHome } from "react-icons/hi2";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        {/* Visual Badge */}
        <div className="relative inline-block">
          <span className="text-8xl font-extrabold tracking-tight text-purple-400 select-none">
            404
          </span>
          <div className=" bg-purple-100 text-purple-600 text-xs font-semibold px-3 py-1 rounded-full border border-purple-200">
            Page Not Found
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2 pt-2">
          <p className="text-gray-500 text-sm leading-relaxed">
            The link you followed might be broken, or the page may have been
            removed or renamed.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <Link
            to="/admin/profile"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-purple-400 text-white font-medium text-sm hover:bg-purple-500 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400/50"
          >
            <HiHome className="w-4 h-4" />
            Take Me To My Profile
          </Link>
        </div>

      </div>
    </div>
  );
}
