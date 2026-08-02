import { Navigate, Outlet, useLocation } from "react-router-dom";
import AppNavBar from "./components/AppNavBar";
import { useAuth } from "../auth/useAuth";
import { Loader } from "../components/Loader";
/**
 * This layout should be used for public pages or where the authenticated user is optional.
 */
export default function AuthLayout() {
  const { isLoading, user } = useAuth();

  const {pathname} =  useLocation();


  if (isLoading) {
    return <Loader text="Validating session..." />;
  }

  // do not allow authenticated users to enter auth pages
  if (user && pathname.startsWith("/auth")) return <Navigate to={"/admin"}></Navigate>;

  return (
    <>
      <div className="bg-gray-50 text-gray-800 min-h-dvh">
        <AppNavBar />
        <div className="pt-10">
          <Outlet />
        </div>
      </div>
    </>
  );
}
