import type { CattreeLink, SocialLink } from "../interfaces";

export const validateURL = (url: string): boolean => {
  const pattern =
    /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/;
  return pattern.test(url);
};

export const getFormattedLinksFromString = (links: string): CattreeLink[] => {
  const userLinks: CattreeLink[] = JSON.parse(links);
  if (
    Array.isArray(userLinks) &&
    userLinks.length > 0 &&
    typeof userLinks[0].name === "string" &&
    typeof userLinks[0].url === "string" &&
    typeof userLinks[0].enabled === "boolean"
  ) {
    console.log("todo: add & validate id attribute");
    return userLinks;
  } else {
    return [];
  }
};
