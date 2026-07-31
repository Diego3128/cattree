import type { CattreeLink, SocialLink } from "../interfaces";

import  slugify from 'react-slugify';


export const validateURL = (url: string): boolean => {
  const pattern =
    /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/;
  return pattern.test(url);
};

export const getFormattedLinksFromString = (links: string): CattreeLink[] => {
  try {
    const userLinks: CattreeLink[] = JSON.parse(links);
    if (
      Array.isArray(userLinks) &&
      userLinks.length > 0 &&
      typeof userLinks[0].name === "string" &&
      typeof userLinks[0].url === "string" &&
      typeof userLinks[0].enabled === "boolean"
    ) {
      return userLinks;
    } else {
      return [];
    }
  } catch (error) {
    return [];
  }
};

export const getUserSocialLinksFromString = (links: string): SocialLink[] => {
  try {
    const userLinks: SocialLink[] = JSON.parse(links);
    if (
      Array.isArray(userLinks) &&
      userLinks.length > 0 &&
      typeof userLinks[0].id === "number" &&
      typeof userLinks[0].name === "string" &&
      typeof userLinks[0].url === "string" &&
      typeof userLinks[0].enabled === "boolean"
    ) {
      return userLinks;
    } else {
      return [];
    }
  } catch (error) {
    return [];
  }
};


export const createSlug = (text: string)=> {
  return slugify(text, {
    delimiter: '-',
  })
}