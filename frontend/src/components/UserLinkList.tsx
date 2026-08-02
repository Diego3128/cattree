import { useEffect, useState } from "react";
import type { SocialLink, User } from "../interfaces";
import SocialLinkItem from "./SocialLinkItem";
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { useQueryClient } from "@tanstack/react-query";
import SocialLinkItemNoDnD from "./SocialLinkItemNoDnD";

interface Props {
  allLinks: SocialLink[];
  enableDnD: boolean;
  updateUserLinks?: boolean; // Updates the real links of the user object in cache. The HomeView component uses the UserProfileCard for decoration purposes. it should not update the real links.
}
export default function UserLinkList({
  allLinks,
  enableDnD,
  updateUserLinks = true,
}: Props) {
  const [enabledLinks, setEnabledLinks] = useState(
    allLinks.filter((Link) => Link.enabled),
  );

  useEffect(() => {
    setEnabledLinks(allLinks.filter((Link) => Link.enabled));
  }, [allLinks]);

  // console.log({ enabledLinks, allLinks });

  const queryClient = useQueryClient();

  const handleDragEnd = (e: DragEndEvent) => {
    //active.id: drag start position (where the drag started)
    //over.id: drop end position (where the drag finished)
    const { active, over } = e;
    if (over && over.id) {
      const currentLinkIndex = enabledLinks.findIndex(
        (link) => link.id === active.id,
      );
      const targetLinkIndex = enabledLinks.findIndex(
        (link) => link.id === over.id,
      );

      //order enabledLinks array, move element from currentLinkIndex to targetLinkIndex
      const orderedLinks = arrayMove(
        enabledLinks,
        currentLinkIndex,
        targetLinkIndex,
      ).map((link, i) => ({ ...link, id: i + 1 })); // Arrange ids in order

      //get disabled links
      const disabledLinks = allLinks.filter((link) => !link.enabled);

      const finalLinks = [...disabledLinks, ...orderedLinks];
      
      if (updateUserLinks) {
        //update user object in cache while keeping disabled links
        queryClient.setQueryData(["get-auth-user"], (prevData: User) => {
          return {
            ...prevData,
            links: JSON.stringify(finalLinks),
          };
        });
      }
      // console.log({activeId: active.id, overId: over.id, currentLinkIndex, targetLinkIndex, finalLinks});
      setEnabledLinks(orderedLinks); //optional, when setting the query data for get-auth-user the component will re-render the new values. But keeping it makes the component smoother
    }
  };

  // const sensors = useSensors(
  //   useSensor(PointerSensor, {
  //     activationConstraint: {
  //       distance: 5,
  //     },
  //   }),
  //   useSensor(TouchSensor, {
  //     activationConstraint: {
  //       delay: 200,
  //       tolerance: 5,
  //     },
  //   }),
  // );

  if (enableDnD) {
    return (
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <ul className="p-2 py-4 flex flex-col gap-3 overflow-hidden">
          <SortableContext
            items={enabledLinks}
            strategy={verticalListSortingStrategy}
          >
            {enabledLinks.map((enabledLink) => (
              <SocialLinkItem key={enabledLink.name} link={enabledLink} />
            ))}
          </SortableContext>
        </ul>
      </DndContext>
    );
  } else {
    return (
      <ul className="p-2 py-4 flex flex-col gap-3 overflow-hidden">
        {enabledLinks.map((enabledLink) => (
          <SocialLinkItemNoDnD key={enabledLink.name} link={enabledLink} />
        ))}
      </ul>
    );
  }
}
