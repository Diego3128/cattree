import { useEffect, useState, type ChangeEvent } from "react";
import { basicSocials } from "../data/basic-socials";
import type { CattreeLink, SocialLink, User } from "../interfaces";
import CattreeInput from "../components/CattreeInput";
import {
  getUserSocialLinksFromString,
  validateURL,
} from "../helpers";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CattreApi } from "../config/api/CattreApi";
import { toast } from "react-toastify";

export default function LinkTreeView() {
  const queryclient = useQueryClient();

  //non-reactive variable
  const user: User = queryclient.getQueryData(["get-auth-user"])!;

  //static links
  const [cattreeLinks, setCattreeLinks] = useState<CattreeLink[]>(basicSocials);

  const updateProfileMutation = useMutation({
    mutationFn: CattreApi.updateUserProfile,
    onError: (error) => {
      // console.log({ error });
      toast.error(error.message ?? "Error updating the profile");
    },
    onSuccess: (data) => {
      // console.log({ data });
      toast.success("Profile updated successfully");
      //set new user links
      setUserSocialLinks(data.links);
    },
  });

    /** Updates user profile with empty array */
  const resetUserSocialLinks = async () => {
    // console.log("resetting links");
    const user: User = queryclient.getQueryData(["get-auth-user"])!; //get latest user object
    await updateProfileMutation.mutateAsync({
      ...user,
      links: JSON.stringify([]), //empty links array
    });
    queryclient.invalidateQueries({ queryKey: ["get-auth-user"] }); // re-validate user query
  };

  /** Updates the local cattreeLinks state taking a 'links' string (must be a valid CattreeLink array) */
  const setUserSocialLinks = (links: string) => {
    // console.log({links});
    try {
      const rawLink = JSON.parse(links); //thows if links is not valid json
      const userLinks: SocialLink[] = getUserSocialLinksFromString(links);

      if (!Array.isArray(userLinks) || !Array.isArray(rawLink)) throw new Error("Invalid user links");

      if (userLinks.length > 0) {
        //map user socialLinks to cattreeLinks state
        const updatedData = cattreeLinks.map((cattlink) => {
          const existingLink = userLinks.find((ul) => ul.name === cattlink.name);
          return existingLink ? existingLink : cattlink;
        });
        setCattreeLinks(updatedData);
      }
    } catch (error) {
      // console.log({error});
      resetUserSocialLinks();
    }
  };

  useEffect(() => {
    //set user links to socialLinks component
    if(user){
      setUserSocialLinks(user.links);
    }
  }, []);

  const onUrlChange = (e: ChangeEvent<HTMLInputElement>) => {
    const targetName = e.target.name ?? "";
    const value = e.target.value ?? "";
    const updatedSocialLinks = cattreeLinks.map((cattLink) =>
      cattLink.name === targetName
        ? {
            ...cattLink,
            url: value,
            enabled: !validateURL(value) ? false : cattLink.enabled, //if invalid set as false, otherwise keep prev value
          }
        : cattLink,
    );

    setCattreeLinks(updatedSocialLinks);
    setUserObjectLinks(updatedSocialLinks, targetName);
  };

  const onEnableChange = (name: string) => {
    const updatedSocialLinks = cattreeLinks.map((cattLink) =>
      cattLink.name === name && validateURL(cattLink.url)
        ? { ...cattLink, enabled: !cattLink.enabled }
        : cattLink,
    );

    setCattreeLinks(updatedSocialLinks);
    setUserObjectLinks(updatedSocialLinks, name);
  };

  /** Sets the new SocialLink[] array to the user.links attribute in cache. This object will be taken later for the update */
  const setUserObjectLinks = (
    newCattreLinks: CattreeLink[],
    newSocialLinkName: string,
  ) => {
    // 1. Get current user social links
    const currentUserLinks: SocialLink[] = getUserSocialLinksFromString(
      (queryclient.getQueryData(["get-auth-user"])! as User).links,
    );

    // 2. Find the target cattreelink from the most recent cattreeLinks state payload (the paramter newCattreLinks)
    const newLink: CattreeLink | undefined = newCattreLinks.find(
      (link) => link.name === newSocialLinkName,
    );
    if (!newLink) return;
    if (!validateURL(newLink.url)) return; //ignore if url is not valid

    // 3. Calculate the greatest enabled ID currently in the list
    // If a link is being disabled, it is excluded from the "current maximum" calculation
    const enabledLinksExcludingCurrent = currentUserLinks.filter(
      (link) => link.enabled && link.name !== newSocialLinkName,
    );

    const maxId =
      enabledLinksExcludingCurrent.length > 0
        ? Math.max(...enabledLinksExcludingCurrent.map((link) => link.id))
        : 0;

    // 4. Assign the correct ID to the new/modified link
    let finalSocialLink: SocialLink;
    if (newLink.enabled) {
      // If enabled, it gets the absolute greatest ID until now
      finalSocialLink = { ...newLink, id: maxId + 1 };
    } else {
      // If disabled, it strictly drops to 0
      finalSocialLink = { ...newLink, id: 0 };
    }

    // 5. Merge/Upsert the link into the existing list without disturbing other links' IDs
    let finalSocialLinks: SocialLink[] = [];
    const linkExists = currentUserLinks.some(
      (link) => link.name === newSocialLinkName,
    );

    if (linkExists) {
      finalSocialLinks = currentUserLinks.map((userLink) =>
        userLink.name === newSocialLinkName ? finalSocialLink : userLink,
      );
    } else {
      finalSocialLinks = [...currentUserLinks, finalSocialLink];
    }

    // 6. Final validation: Filter out invalid URLs
    const filteredLinks = finalSocialLinks.filter(link => validateURL(link.url));

    // 7. Re-arrange link ids
    //take links with id 0
    const disabledLinks = filteredLinks.filter((link) => !link.enabled);

    const enabledArrangedLinks = filteredLinks
      .filter((link) => link.enabled) //take enabled links,
      .sort((a, b) => a.id - b.id) // arrange them asc
      .map((link, i) => ({ ...link, id: i + 1 })); // arrange their in numeric order, 1.2.3.4...

    const newSocialLinks = [...disabledLinks, ...enabledArrangedLinks];

    // console.log({ filteredLinks, newSocialLinks });

    // 7. Save back to React Query cache
    queryclient.setQueryData(["get-auth-user"], (prevUser: User) => {
      return {
        ...prevUser,
        links: JSON.stringify(newSocialLinks),
      };
    });
  };

  const onUpdateLinks = async () => {
    //update user profile
    const user: User = queryclient.getQueryData(["get-auth-user"])!;
    await updateProfileMutation.mutateAsync(user);
  };

  return (
    <div className="space-y-5">
      {/* <h1>LinkTreeView</h1> */}
      <ul className="space-y-4 max-h-[70dvh] overflow-auto">
        {cattreeLinks.map((item) => (
          <li key={item.name}>
            <CattreeInput
              link={item}
              onUrlChange={onUrlChange}
              onEnableChange={onEnableChange}
            />
          </li>
        ))}
      </ul>

      <div>
        <button
          disabled={updateProfileMutation.isPending}
          onClick={onUpdateLinks}
          className="bg-purple-400 w-full text-white text-center font-bold p-2 rounded-lg"
        >
          Save
        </button>
      </div>
    </div>
  );
}
