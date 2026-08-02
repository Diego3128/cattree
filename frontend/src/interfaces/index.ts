export interface User {
  id: string;
  name: string;
  email: string;
  handle: string;
  description: string;
  image: string;
  links: string;
}

export type HandleData = Pick<User ,"name" | "handle" | "description" | "image" | "links">;

export type RegisterForm = Pick<User, "name" | "email" | "handle"> & {
  password: string;
  passwordConfirmation: string;
};

export type LoginForm = Pick<User, "email"> & {
  password: string;
};

export type UserProfileForm = Pick<User, "name" | "handle" | "description">;

/** Database object type */
export type SocialLink = {
  id: number;
  name: string;
  url: string;
  enabled: boolean;
};

/** Frontend link type */
export type CattreeLink = Pick<SocialLink, 'name' | 'url' | 'enabled'>
