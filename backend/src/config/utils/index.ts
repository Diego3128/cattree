/**
 *Allows letters, numbers, underscores, and hyphens 
 */ 
export const isValidSlug = (handle: string) => {
  return  /^[a-zA-Z0-9_-]+$/.test(handle);
};
