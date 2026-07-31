import { Outlet } from "react-router-dom";
import AuthNavbar from "./components/AuthNavbar";

export default function AuthLayout() {
  return (
    <>
      <div className="bg-gray-50 text-gray-800 min-h-dvh">
        <AuthNavbar />
        <div className="pt-10">
          <Outlet />
        </div>
      </div>
    </>
  );
}
