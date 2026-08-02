import Logo from "../../components/Logo";
import { useAuth } from "../../auth/useAuth";
import { LuUsersRound } from "react-icons/lu";
import AppNavigation from "../../components/nav/AppNavigation";

export default function AppNavBar() {
  const { isLoading, user } = useAuth();

  return (
    <div
      className="fixed z-50 top-0 left-0 w-full flex justify-between px-2 pb-1 bg-white "
    >
      <nav className="flex gap-1 items-center">
        {isLoading ? (
          <div className=" flex gap-1 items-center justify-center animate-pulse  text-gray-800 ">
            <LuUsersRound className="size-6" />
            <span className="font-medium text-2xl">...</span>
          </div>
        ) : (
          <AppNavigation user={user} />
        )}
      </nav>

      <div>
        <Logo />
      </div>
    </div>
  );
}
