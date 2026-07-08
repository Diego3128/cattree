import type { CattreeLink } from "../interfaces";

interface Props {
  links: CattreeLink[];
}
export default function UserLinkList({ links }: Props) {
  return (
    <ul className="p-2 flex flex-wrap gap-1 justify-around items-center">
      {links.map((link) => (
        <li className="group w-5/12" key={link.name}>
          <a
            href={link.url}
            target="_blank"
            className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg group-hover:border-purple-400 group-active:border-purple-400"
          >
            <div
              className="size-9"
              style={{
                backgroundImage: `url(/assets/social/icon_${link.name}.svg)`,
              }}
            ></div>
            <span className="capitalize font-medium text-gray-600 group-hover:text-purple-500 group-active:text-purple-500">
              {link.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
