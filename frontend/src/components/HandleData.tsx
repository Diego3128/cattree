import { getUserSocialLinksFromString } from "../helpers";
import type { HandleData as HandleDataType } from "../interfaces";

interface Props {
  user: HandleDataType;
}

export default function HandleData({ user }: Props) {
  const userLinks = getUserSocialLinksFromString(user.links).filter((link) => link.enabled);

  // console.log({user});

  return (
    <article className="max-w-11/12 md:max-w-3xl mx-auto my-8 p-6 bg-white rounded-2xl shadow-xl border border-gray-100 transition-all duration-300">
      {/* Header / Avatar & Bio */}
      <header className="flex flex-col items-center text-center space-y-3">
        {/* Avatar Container with Ring */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-linear-to-r from-purple-500 to-indigo-500 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-300"></div>
          <img
            draggable={false}
            src={user.image || "/assets/default-avatar.png"}
            alt={user.name}
            className="relative size-24 rounded-full object-cover border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* User Info */}
        <div className="">
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">
            {user.name}
          </h1>
          <p className=" text-[10px] font-medium text-purple-500 hover:text-purple-600 transition-colors">
            @{user.handle}
          </p>
        </div>

        {/* Description */}
        {user.description && (
          <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
            {user.description}
          </p>
        )}
      </header>

      {/* Active Social Links */}
      <section className="mt-6 flex flex-col gap-3">
        {userLinks.length > 0 ? (
          userLinks.map((link) => (
            <a
              draggable={false}
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-3.5 bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-300 rounded-xl shadow-sm hover:shadow transition-all duration-200 active:scale-[0.99]"
            >
              <div className="flex items-center gap-3">
                <img
                  src={`/assets/social/icon_${link.name}.svg`}
                  alt=""
                  className="size-6 object-contain transition-transform duration-200 group-hover:scale-110"
                />
                <span className="capitalize font-semibold text-gray-700 group-hover:text-purple-600 transition-colors text-sm">
                  {link.name}
                </span>
              </div>

              {/* Arrow Indicator */}
              <span className="text-gray-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all text-xs font-bold">
                →
              </span>
            </a>
          ))
        ) : (
          <p className="text-center text-xs text-gray-400 py-4">
            This use hasn't set any links yet.
          </p>
        )}
      </section>
    </article>
  );
}
