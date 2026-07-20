import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { SocialLink } from "../interfaces";

interface Props {
  link: SocialLink;
}
export default function SocialLinkItem({ link }: Props) {
  //attributes: attributes for the  sortable element
  //listeners: events
  //setNodeRef: where to apply drag n drop
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: link.id, //unique id
  });

  const styles = {
    transform: CSS.Transform.toString(transform),
    transition: transition,
  };

  //TODO: fix link activation. Link does not work, drag event is triggered first. try programatic navigation?

  return (
    <li
      style={styles}
      className="group cursor-grab active:cursor-grabbing"
      {...attributes}
      {...listeners}
      ref={setNodeRef}
    >
      {isDragging ? (
        <span className=" bg-white flex items-center gap-2 p-2 border border-gray-200 rounded-lg group-hover:border-purple-400 group-active:border-purple-400  pointer-events-none">
          <div
            className="size-9"
            style={{
              backgroundImage: `url(/assets/social/icon_${link.name}.svg)`,
            }}
          ></div>
          <span className="capitalize font-medium text-gray-600 group-hover:text-purple-500 group-active:text-purple-500">
            {link.name}
          </span>
        </span>
      ) : (
        <a
          href={link.url}
          target="_blank"
          className="bg-white flex items-center gap-2 p-2 border border-gray-200 rounded-lg group-hover:border-purple-400 group-active:border-purple-400 pointer-events-none"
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
      )}
    </li>
  );
}
