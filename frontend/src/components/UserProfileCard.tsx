import { useEffect, useState } from "react";
import type { User } from "../interfaces";
import {  getUserSocialLinksFromString, validateURL } from "../helpers";
import UserLinkList from "./UserLinkList";

interface Props {
  user: User;
}

export default function UserProfileCard({ user }: Props) {
  const [links, setLinks] = useState(getUserSocialLinksFromString(user.links));

  const displayedLinks = links.filter(
    (link) => validateURL(link.url) && link.enabled,
  );

  useEffect(() => {
    //update links when user state changes
    setLinks(getUserSocialLinksFromString(user.links));
  }, [user]);

  return (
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
        <UserLinkList links={displayedLinks} />
      </div>
    </div>
  );
}
