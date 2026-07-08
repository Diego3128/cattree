import { useEffect, useState, type ChangeEvent } from "react";
import { basicSocials } from "../data/basic-socials";
import type { CattreeLink, SocialLink, User } from "../interfaces";
import CattreeInput from "../components/CattreeInput";
import { getFormattedLinksFromString, validateURL } from "../helpers";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CattreApi } from "../config/api/CattreApi";
import { toast } from "react-toastify";

export default function LinkTreeView() {
  const queryclient = useQueryClient();

  const user: User = queryclient.getQueryData(["get-auth-user"])!;

  //static links
  const [socialLinks, setSocialLinks] = useState<CattreeLink[]>(basicSocials);

  const updateProfileMutation = useMutation({
    mutationFn: CattreApi.updateUserProfile,
    onError: (error) => {
      // console.log({ error });
      toast.error(error.message ?? "Error updating the profile");
    },
    onSuccess: (data) => {
      // console.log({ data });
      toast.success("Profile updated successfully");
      //set new user data
      setUserSocialLinks(data.links);
    },
  });

  /** Updates the socialLinks state taking a 'links' string (must be a valid CattreeLink array) */
  const setUserSocialLinks = (links: string) => {
    const userLinks: CattreeLink[] = getFormattedLinksFromString(links);
    if (Array.isArray(userLinks) && userLinks.length > 0) {
      //map with socialLinks state
      const updatedData = socialLinks.map((sl) => {
        const existingLink = userLinks.find((ul) => ul.name === sl.name);
        return existingLink ? existingLink : sl;
      });
      // console.log({ updatedData });
      setSocialLinks(updatedData);
    } else {
      toast.error("Invalid user links");
      console.log({ userLinks });
    }
  };

  useEffect(() => {
    setUserSocialLinks(user.links);
  }, [user]);

  const onUrlChange = (e: ChangeEvent<HTMLInputElement>) => {
    const targetName = e.target.name ?? "";
    const value = e.target.value ?? "";
    const updatedLinks = socialLinks.map((sl) =>
      sl.name === targetName
        ? {
            ...sl,
            url: value,
            enabled: !validateURL(value) ? false : sl.enabled, //if invalide set as false, otherwise keep prev value
          }
        : sl,
    );
    setSocialLinks(updatedLinks);
    setUserObjectLinks(updatedLinks);
  };

  const onEnableChange = (name: string) => {
    const updatedLinks = socialLinks.map((sl) =>
      sl.name === name && validateURL(sl.url)
        ? { ...sl, enabled: !sl.enabled }
        : sl,
    );

    setSocialLinks(updatedLinks);
    setUserObjectLinks(updatedLinks);
  };

  const setUserObjectLinks = (links: CattreeLink[]) => {
    console.log("update get-auth-user");
    //validate if links should be enable
    const newLinks = links.map((link) =>
      validateURL(link.url) ? link : { ...link, enabled: false },
    );
    //set new links to the user object in cache
    queryclient.setQueryData(["get-auth-user"], (prevUser: User) => {
      return {
        ...prevUser,
        links: JSON.stringify(newLinks),
      };
    });
  };

  const onUpdateLinks = async () => {
    //update user profile
    const user: User = queryclient.getQueryData(["get-auth-user"])!;
    // return;
    await updateProfileMutation.mutateAsync(user);
  };

  return (
    <div className="space-y-5">
      {/* <h1>LinkTreeView</h1> */}
      <ul className="space-y-4 max-h-[70dvh] overflow-auto">
        {socialLinks.map((item) => (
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
