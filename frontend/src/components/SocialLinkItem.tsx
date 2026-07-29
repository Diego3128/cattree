import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { SocialLink } from "../interfaces";
import { GoGrabber } from "react-icons/go";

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
    // isDragging,
  } = useSortable({
    id: link.id, //unique id
  });

  const styles = {
    transform: CSS.Transform.toString(transform),
    transition: transition,
  };

  return (
    <li
      style={styles}
      className="group flex gap-2 justify-between border bg-white border-gray-200 rounded-lg hover:border-purple-400 active:border-purple-400 px-1 "
      ref={setNodeRef}
    >
      <a
        draggable={false}
        href={link.url}
        target="_blank"
        className="bg-white flex items-center gap-2 p-2 w-10/12"
      >
        <div
          className="size-9  bg-no-repeat bg-center bg-contain"
          style={{
            backgroundImage: `url(/assets/social/icon_${link.name}.svg)`,
          }}
        ></div>
        <span className="capitalize font-medium text-gray-600 group-hover:text-purple-500 group-active:text-purple-500">
          {link.name}
        </span>
      </a>
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing w-fit flex justify-center items-center touch-none"
      >
        <GoGrabber className="size-7" />
      </button>
    </li>
  );
}
