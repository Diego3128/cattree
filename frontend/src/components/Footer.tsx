import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-950 text-gray-300">

      <div className="relative max-w-7xl mx-auto px-6 py-2">
        <div className="flex flex-col items-center gap-5">
          <Logo showLabel={false} />

          <p className="max-w-md text-center text-balance text-sm text-gray-400">
            Manage all your social profiles in one place and share your online
            presence with a single link.
          </p>

          <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <Link to="/" className="transition hover:text-purple-400">
              Home
            </Link>

            <Link to="/auth/login" className="transition hover:text-purple-400">
              Login
            </Link>

            <Link
              to="/auth/register"
              className="transition hover:text-purple-400"
            >
              Register
            </Link>
          </nav>

          <div className="h-px w-full max-w-xl bg-white/10" />

          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} Cattre. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}