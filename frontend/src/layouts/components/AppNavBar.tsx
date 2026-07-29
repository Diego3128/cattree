import { Link, useLocation } from "react-router-dom";
import AdminNavigation from "../../components/nav/AdminNavigation";
import HomeNavigation from "../../components/nav/HomeNavigation";
import Logo from "./Logo";

export default function AppNavBar() {
  const { pathname } = useLocation();

  console.log({ pathname });

  const isAdminPage = pathname.startsWith("/admin");

  const isHomePage = pathname === "/";

  return (
    <div className="fixed z-50 top-0 left-0 w-full flex justify-between px-2 pb-1 bg-white ">
      <nav className="flex gap-1">
        {isAdminPage && <AdminNavigation />}

        {isHomePage && <HomeNavigation />}
      </nav>

      <div>
        <Logo />
      </div>
    </div>
  );
}
