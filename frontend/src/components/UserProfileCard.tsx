import type {  User } from "../interfaces";
import { getUserSocialLinksFromString } from "../helpers";
import UserLinkList from "./UserLinkList";

import { Link } from "react-router-dom";

interface Props {
  user: User;
}

export default function UserProfileCard({ user }: Props) {
  const allLinks = getUserSocialLinksFromString(user.links);


  return (
    <div className="bg-white shadow-xl border border-purple-100 shadow-gray-200 min-h-96 rounded-sm space-y-2.5 ">
      <h2 className="p-2 bg-purple-400 rounded-br-xl rounded-bl-xl text-center font-bold text-white max-w-11/12 w-fit mx-auto">
        Checkout my profile:
        <Link to={`/${user.handle}`} target="_blank" className="font-bold bg-white inline ml-2 p-1 text-gray-500 rounded-sm">
          /{user.handle}
        </Link>
      </h2>

      <div className="flex justify-center">
        <div className="size-40 bg-gray-700 rounded-full overflow-hidden">
          {user.image ? (
            <img
              draggable="false"
              className="w-full h-full object-cover"
              src={user.image}
              alt=""
            />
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
      <div className="py-3">
        <h2 className="w-fit p-2 mb-2 bg-purple-400 pr-6 rounded-tr-lg rounded-br-lg text-white font-medium capitalize">
          My socials
        </h2>
        <UserLinkList allLinks={allLinks} />
      </div>
    </div>
  );
}
