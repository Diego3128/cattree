import type { User } from "../interfaces";
import AppNavBar from "../layouts/components/AppNavBar";
import NavigationTabs from "./NavigationTabs";
import { Outlet } from "react-router-dom";
import UserProfileCard from "./UserProfileCard";

export default function UserTree({ user }: { user: User }) {
  //When user changes, the component will be re-rendered. user comes from the AppLayout component, which fetches the authenticated user data using the useQuery hook.
  return (
    <div className="bg-gray-50 text-gray-800">
      <AppNavBar />

      <div className="mt-10 py-3 max-w-6xl mx-auto px-3">
        <NavigationTabs />

        <div className="grid md:grid-cols-2 md:gap-8 lg:gap-14  min-h-[80dvh] max-h-[80dvh] l">
          <div>
            <Outlet />
          </div>

          <div>
            <UserProfileCard user={user} />
          </div>
        </div>
      </div>
    </div>
  );
}
