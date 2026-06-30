import type { User } from "../interfaces";
import AppNavBar from "../layouts/components/AppNavBar";
import NavigationTabs from "./NavigationTabs";
import { Outlet } from "react-router-dom";

export default function UserTree({ user }: { user: User }) {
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
            {/* todo: create profile card component */}
            <div className="bg-white shadow-xl border border-purple-100 shadow-gray-200 min-h-96 rounded-sm space-y-2.5 ">
              <h2 className="p-2 bg-purple-400 rounded-br-xl rounded-bl-xl text-center font-bold text-white max-w-11/12 w-fit mx-auto">
                Checkout my profile:
                <span className="font-bold bg-white inline ml-2 p-1 text-gray-500 rounded-sm">
                  /{user.handle}
                </span>
              </h2>

              <div className="flex justify-center">
                <div className="size-40 bg-gray-700 rounded-full overflow-hidden">
                  {user.image ? (
                    <img draggable="false" className="w-full h-full object-cover" src={user.image} alt="" />
                  ) : (
                    <div>default image</div>
                  )}
                </div>
              </div>

              <div className="py-3 px-2 ">
                <p className="text-gray-500 text-balance leading-6 text-center">
                  {user.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
