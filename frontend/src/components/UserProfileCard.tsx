import type { User } from "../interfaces";
import { getUserSocialLinksFromString } from "../helpers";
import UserLinkList from "./UserLinkList";

import { Link } from "react-router-dom";

interface Props {
  user: User;
  enableDnD: boolean;
  updateUserLinks?: boolean;
}

export default function UserProfileCard({ user, enableDnD, updateUserLinks }: Props) {
  const allLinks = getUserSocialLinksFromString(user.links);

  return (
    <div className="bg-white border border-purple-100  min-h-96 rounded-sm space-y-2.5 ">
      <h2 className="p-2 bg-purple-400 rounded-br-xl rounded-bl-xl text-center font-bold text-white max-w-11/12 w-fit mx-auto">
        Checkout my profile:
        <Link
          to={`/${user.handle}`}
          target="_blank"
          className="font-bold bg-white inline ml-2 p-1 text-gray-500 rounded-sm"
        >
          /{user.handle}
        </Link>
      </h2>

      <div className="flex justify-center">
        <div className="size-40 rounded-full overflow-hidden">
          {user.image ? (
            <img
              draggable="false"
              className="w-full h-full object-cover"
              src={user.image}
              alt=""
            />
          ) : (
            <div>
              <svg
                fill="#f5f5f5"
                version="1.1"
                id="Capa_1"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 121.6 121.6"
                xmlSpace="preserve"
                stroke="#f5f5f5"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <g>
                    {" "}
                    <path d="M30,108.785c9,4.601,19.1,7,29.2,7.2c0.5,0,1.1,0,1.6,0c10.2,0,20.3-2.2,29.5-6.6c8.399-4,16-10,21.601-17.5 c6.399-8.601,9.699-18.9,9.699-29.601c0-6.8,0-13.5,0-20.3c0-7.4,0-14.7,0-22.1c0-2.6,0-5.2,0-7.7c0-4.7-4.699-7.8-9-6.1l-22.8,9.5 c-1.5,0.6-3.2,0.7-4.7,0.1c-7.4-2.9-15.6-4.4-24.3-4.4s-16.9,1.6-24.3,4.4c-1.5,0.6-3.2,0.5-4.7-0.1L9,6.385c-4.3-1.8-9,1.4-9,6.1 c0,3.5,0,7.1,0,10.6c0,7.3,0,14.6,0,22c0,6.2,0,12.3,0,18.5c0,9.9,3.2,19.5,8.9,27.5C14.3,98.585,21.7,104.585,30,108.785z M83,62.485c5.5,0,10,4.5,10,10s-4.5,10-10,10s-10-4.5-10-10C73,66.886,77.5,62.485,83,62.485z M38.6,62.485c5.5,0,10,4.5,10,10 s-4.5,10-10,10s-10-4.5-10-10C28.6,66.886,33.1,62.485,38.6,62.485z"></path>{" "}
                  </g>{" "}
                </g>
              </svg>
            </div>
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
        <UserLinkList updateUserLinks={updateUserLinks} allLinks={allLinks} enableDnD={enableDnD} />
      </div>
    </div>
  );
}
